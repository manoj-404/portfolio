import express from 'express';
import cors from 'cors';
import { config } from './config/env.js';
import router from './routes/contact.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

// Trust Railway's reverse proxy so express-rate-limit reads the client IP accurately
app.set('trust proxy', 1);

const allowedOrigins = config.clientOrigin
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

function isOriginAllowed(origin) {
  const normalized = origin.replace(/\/+$/, '');
  return allowedOrigins.some((pattern) => {
    if (pattern === '*' || pattern === normalized) return true;
    if (pattern.includes('*')) {
      const escaped = pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\\\*/g, '[^.]+');
      return new RegExp(`^${escaped}$`).test(normalized);
    }
    return false;
  });
}

const corsOptions = {
  origin(origin, callback) {
    if (!origin || isOriginAllowed(origin)) {
      return callback(null, true);
    }
    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(express.json({ limit: '10kb' }));

app.use('/api', router);

app.use(notFound);
app.use(errorHandler);

export default app;
