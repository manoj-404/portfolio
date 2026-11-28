import nodemailer from 'nodemailer';
import { config } from '../config/env.js';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

let cachedTransporter = null;

function getTransporter() {
  if (config.nodeEnv === 'test' || !config.smtpUser || !config.smtpPass) return null;
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: config.smtpHost,
      port: config.smtpPort,
      secure: config.smtpSecure,
      auth: {
        user: config.smtpUser,
        pass: config.smtpPass,
      },
    });
  }
  return cachedTransporter;
}

/**
 * Send portfolio contact form submission via SMTP to the site owner.
 * Skips cleanly when SMTP_USER / SMTP_PASS are not configured.
 */
export async function sendContactEmail({ name, email, subject, message }) {
  const transporter = getTransporter();
  if (!transporter) {
    return { skipped: true, reason: 'SMTP credentials not configured' };
  }

  const info = await transporter.sendMail({
    from: `"Portfolio Contact" <${config.smtpUser}>`,
    to: config.smtpTo,
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    text: [
      `New contact form submission from ${name} (${email})`,
      '',
      `Subject: ${subject}`,
      '',
      'Message:',
      message,
    ].join('\n'),
    html: `
      <div style="font-family:system-ui,-apple-system,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#0b0b0e;color:#f4f4f5;border-radius:12px;border:1px solid #27272a;">
        <h2 style="margin:0 0 16px;color:#ffffff;">New Portfolio Message</h2>
        <p style="margin:0 0 8px;"><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
        <p style="margin:0 0 16px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <div style="padding:16px;background:#18181d;border-radius:8px;white-space:pre-wrap;line-height:1.6;">${escapeHtml(message)}</div>
      </div>
    `,
  });

  return { skipped: false, messageId: info.messageId };
}

