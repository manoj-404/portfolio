const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function stripHtml(str) {
  return str.replace(/<[^>]*>/g, '');
}

function stripControl(str) {
  return str.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
}

function sanitizeText(str, preserveNewlines = false) {
  let s = stripHtml(stripControl(str)).trim();
  if (preserveNewlines) {
    s = s.split('\n').map((line) => line.replace(/\s+/g, ' ').trim()).join('\n');
  } else {
    s = s.replace(/\s+/g, ' ');
  }
  return s;
}

export function validateContact(req, res, next) {
  const raw = req.body || {};
  const errors = {};

  const fields = ['name', 'email', 'subject', 'message'];
  for (const field of fields) {
    if (!raw[field] || typeof raw[field] !== 'string' || !raw[field].trim()) {
      errors[field] = `${field} is required`;
    }
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ errors });
  }

  const name = sanitizeText(raw.name);
  const email = sanitizeText(raw.email);
  const subject = sanitizeText(raw.subject);
  const message = sanitizeText(raw.message, true);

  if (name.length < 2 || name.length > 100) errors.name = 'Name must be 2–100 characters';
  if (!EMAIL_RE.test(email) || email.length > 254) errors.email = 'Enter a valid email address (max 254 characters)';
  if (subject.length < 3 || subject.length > 150) errors.subject = 'Subject must be 3–150 characters';
  if (message.length < 10 || message.length > 5000) errors.message = 'Message must be 10–5000 characters';

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ errors });
  }

  req.body = { name, email, subject, message };
  next();
}

