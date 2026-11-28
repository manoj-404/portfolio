import { Router } from 'express';
import { health, createContact } from '../controllers/contactController.js';
import { validateContact } from '../middleware/validate.js';
import { contactLimiter } from '../middleware/rateLimiter.js';
import { supabase } from '../config/supabase.js';

const router = Router();

router.get('/health', health);
router.post('/contact', contactLimiter, validateContact, createContact(supabase));

export default router;

