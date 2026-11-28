import { supabase } from '../config/supabase.js';
import { saveContact } from '../services/contact.service.js';

export function health(req, res) {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
}

export function createContact(db = supabase) {
  return async (req, res, next) => {
    try {
      const result = await saveContact(db, req.body);
      res.status(201).json({
        ...result,
        message: 'Your message has been received. Thank you!',
      });
    } catch (err) {
      next(err);
    }
  };
}

