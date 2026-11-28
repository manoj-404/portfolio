import express from 'express';
import cors from 'cors';
import { config } from './config/env.js';
import router from './routes/contact.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(cors({ origin: config.clientOrigin }));
app.use(express.json({ limit: '10kb' }));

app.use('/api', router);

app.use(notFound);
app.use(errorHandler);

export default app;
