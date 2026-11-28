import { supabase } from '../config/supabase.js';
import { saveContact } from '../services/contact.service.js';
import { sendContactEmail } from '../services/email.service.js';

export function health(req, res) {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
}

export function createContact(db = supabase, mailer = sendContactEmail) {
  return async (req, res, next) => {
    try {
      const result = await saveContact(db, req.body);

      try {
        const mailResult = await mailer(req.body);
        if (mailResult?.skipped) {
          console.warn(`[smtp] ${mailResult.reason}`);
        }
      } catch (mailErr) {
        console.error('[smtp] Failed to send email notification:', mailErr.message);
      }

      res.status(201).json({
        ...result,
        message: 'Your message has been received. Thank you!',
      });
    } catch (err) {
      next(err);
    }
  };
}
