import cors from 'cors';
import cookieParser from 'cookie-parser';
import express from 'express';
import { environment } from './config/environment.js';
import { errorMiddleware } from './middleware/errorMiddleware.js';
import { notFoundMiddleware } from './middleware/notFoundMiddleware.js';
import healthRoutes from './routes/healthRoutes.js';

const app = express();

app.disable('x-powered-by');
app.use(cors({
  origin: environment.clientUrl,
  credentials: true,
}));
app.use(cookieParser());
app.use(express.json({ limit: '1mb' }));
app.use('/api', healthRoutes);
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
