import { describe, it, expect, vi } from 'vitest';
import express from 'express';
import request from 'supertest';
import rateLimit from 'express-rate-limit';
import { validateContact } from '../middleware/validate.js';
import { createContact, health } from '../controllers/contactController.js';
import { notFound, errorHandler } from '../middleware/errorHandler.js';

// ---------------------------------------------------------------------------
// Mock DB factory
// ---------------------------------------------------------------------------
function mockDb(overrides = {}) {
  const defaults = {
    data: { id: 'test-uuid', created_at: '2024-01-01T00:00:00Z' },
    error: null,
  };
  const result = { ...defaults, ...overrides };

  return {
    from: () => ({
      insert: () => ({
        select: () => ({
          single: async () => result,
        }),
      }),
    }),
  };
}

// ---------------------------------------------------------------------------
// Test app factory (fresh limiter per call so rate-limit tests are isolated)
// ---------------------------------------------------------------------------
function makeApp(db, { freshLimiter = false, mailer } = {}) {
  const app = express();
  app.use(express.json({ limit: '10kb' }));

  const limiter = freshLimiter
    ? rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 5,
        standardHeaders: true,
        legacyHeaders: false,
        handler: (_req, res) => {
          res.status(429).json({ error: 'Too many requests. Please try again later.' });
        },
      })
    : rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 1000, // effectively unlimited for non-rate-limit tests
        standardHeaders: true,
        legacyHeaders: false,
      });

  const router = express.Router();
  router.get('/health', health);
  router.post('/contact', limiter, validateContact, createContact(db, mailer));

  app.use('/api', router);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}

// ---------------------------------------------------------------------------
// Valid payload helper
// ---------------------------------------------------------------------------
const validPayload = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  subject: 'Hello there',
  message: 'This is a test message that is long enough.',
};

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('GET /api/health', () => {
  it('returns 200 with status ok', async () => {
    const app = makeApp(mockDb());
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.timestamp).toBeDefined();
  });
});

describe('POST /api/contact — success', () => {
  it('returns 201 with id, createdAt, and message on valid payload', async () => {
    const app = makeApp(mockDb());
    const res = await request(app).post('/api/contact').send(validPayload);
    expect(res.status).toBe(201);
    expect(res.body.id).toBe('test-uuid');
    expect(res.body.createdAt).toBe('2024-01-01T00:00:00Z');
    expect(res.body.message).toMatch(/received/i);
  });
});

describe('POST /api/contact — validation errors', () => {
  it('returns 400 with errors.name when name is missing', async () => {
    const app = makeApp(mockDb());
    const res = await request(app)
      .post('/api/contact')
      .send({ ...validPayload, name: '' });
    expect(res.status).toBe(400);
    expect(res.body.errors?.name).toBeDefined();
  });

  it('returns 400 with errors.email when email is missing', async () => {
    const app = makeApp(mockDb());
    const res = await request(app)
      .post('/api/contact')
      .send({ ...validPayload, email: '' });
    expect(res.status).toBe(400);
    expect(res.body.errors?.email).toBeDefined();
  });

  it('returns 400 when message is missing', async () => {
    const app = makeApp(mockDb());
    const res = await request(app)
      .post('/api/contact')
      .send({ ...validPayload, message: '' });
    expect(res.status).toBe(400);
    expect(res.body.errors?.message).toBeDefined();
  });

  it('returns 400 with errors.email on invalid email format', async () => {
    const app = makeApp(mockDb());
    const res = await request(app)
      .post('/api/contact')
      .send({ ...validPayload, email: 'not-an-email' });
    expect(res.status).toBe(400);
    expect(res.body.errors?.email).toBeDefined();
  });

  it('returns 400 when message is too short (5 chars)', async () => {
    const app = makeApp(mockDb());
    const res = await request(app)
      .post('/api/contact')
      .send({ ...validPayload, message: 'Hi!' });
    expect(res.status).toBe(400);
    expect(res.body.errors?.message).toBeDefined();
  });

  it('returns 400 when name is whitespace-only', async () => {
    const app = makeApp(mockDb());
    const res = await request(app)
      .post('/api/contact')
      .send({ ...validPayload, name: '   ' });
    expect(res.status).toBe(400);
    expect(res.body.errors?.name).toBeDefined();
  });

  it('strips HTML tags from input (script tag in name → too short after strip → 400)', async () => {
    const app = makeApp(mockDb());
    // "<script>a</script>" strips to "a" which is 1 char → fails length check
    const res = await request(app)
      .post('/api/contact')
      .send({ ...validPayload, name: '<script>a</script>' });
    expect(res.status).toBe(400);
    expect(res.body.errors?.name).toBeDefined();
  });
});

describe('POST /api/contact — database failure', () => {
  it('returns 500 without internal error details when DB throws', async () => {
    const failingDb = {
      from: () => ({
        insert: () => ({
          select: () => ({
            single: async () => ({ data: null, error: { message: 'DB connection refused' } }),
          }),
        }),
      }),
    };
    const app = makeApp(failingDb);
    const res = await request(app).post('/api/contact').send(validPayload);
    expect(res.status).toBe(500);
    // Must NOT leak internal error message
    expect(JSON.stringify(res.body)).not.toContain('DB connection refused');
    expect(res.body.error).toBeDefined();
  });
});

describe('404 handler', () => {
  it('returns 404 JSON for unknown routes', async () => {
    const app = makeApp(mockDb());
    const res = await request(app).get('/api/unknown');
    expect(res.status).toBe(404);
    expect(res.body.error).toBeDefined();
  });
});

describe('Rate limiting', () => {
  it('returns 429 on the 6th request within the window', async () => {
    // Fresh limiter with max=5
    const app = makeApp(mockDb(), { freshLimiter: true });

    // Send 5 valid requests (should all pass)
    for (let i = 0; i < 5; i++) {
      await request(app).post('/api/contact').send(validPayload);
    }

    // 6th request should be rate-limited
    const res = await request(app).post('/api/contact').send(validPayload);
    expect(res.status).toBe(429);
    expect(res.body.error).toMatch(/too many requests/i);
  });
});

describe('POST /api/contact — SMTP email notification', () => {
  it('calls mailer with sanitized payload on valid submission', async () => {
    const mailer = vi.fn().mockResolvedValue({ skipped: false, messageId: 'smtp-123' });
    const app = makeApp(mockDb(), { mailer });
    const res = await request(app).post('/api/contact').send(validPayload);
    expect(res.status).toBe(201);
    expect(mailer).toHaveBeenCalledTimes(1);
    expect(mailer).toHaveBeenCalledWith(validPayload);
  });

  it('still returns 201 if SMTP mailer throws after DB save', async () => {
    const mailer = vi.fn().mockRejectedValue(new Error('SMTP connection timeout'));
    const app = makeApp(mockDb(), { mailer });
    const res = await request(app).post('/api/contact').send(validPayload);
    expect(res.status).toBe(201);
    expect(res.body.id).toBe('test-uuid');
  });
});

