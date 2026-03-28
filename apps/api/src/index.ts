import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import authMiddleware from './middleware/auth';
import rateLimitMiddleware from './middleware/rateLimit';
import profileRoutes from './routes/profile';
import contextRoutes from './routes/context';
import memoryRoutes from './routes/memory';
import trustRoutes from './routes/trust';
import accessGrantsRoutes from './routes/access-grants';
import activityRoutes from './routes/activity';
import integrationsRoutes from './routes/integrations';

dotenv.config();

const app: Express = express();
const port = process.env.API_PORT || 3000;

// Middleware
app.use(express.json());
app.use(rateLimitMiddleware);

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Protected routes
app.use('/api/v1/profile', authMiddleware, profileRoutes);
app.use('/api/v1/context', authMiddleware, contextRoutes);
app.use('/api/v1/memory', authMiddleware, memoryRoutes);
app.use('/api/v1/trust', authMiddleware, trustRoutes);
app.use('/api/v1/access-grants', authMiddleware, accessGrantsRoutes);
app.use('/api/v1/activity', authMiddleware, activityRoutes);
app.use('/api/v1/integrations', authMiddleware, integrationsRoutes);

// Error handling
app.use((err: Error, req: Request, res: Response) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, () => {
  console.log(`API server running at http://localhost:${port}`);
});
