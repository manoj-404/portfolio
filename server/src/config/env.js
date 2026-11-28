import 'dotenv/config';

const required = ['CLIENT_ORIGIN'];
const supabaseRequired = ['SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY'];

const isTest = process.env.NODE_ENV === 'test';

const missing = [
  ...required.filter((k) => !process.env[k]),
  ...(isTest ? [] : supabaseRequired.filter((k) => !process.env[k])),
];

if (missing.length > 0) {
  console.error(`Missing required environment variables: ${missing.join(', ')}`);
  process.exit(1);
}

export const config = Object.freeze({
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  supabaseUrl: process.env.SUPABASE_URL || '',
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  smtpHost: process.env.SMTP_HOST || 'smtp.gmail.com',
  smtpPort: parseInt(process.env.SMTP_PORT || '587', 10),
  smtpSecure: process.env.SMTP_SECURE === 'true',
  smtpUser: process.env.SMTP_USER || '',
  smtpPass: process.env.SMTP_PASS || '',
  smtpTo: process.env.SMTP_TO || process.env.SMTP_USER || 'sidzerax@gmail.com',
});

