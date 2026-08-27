import express, { Express } from 'express';
import cors from 'cors';
import { getEnv } from './utils/env.js';
import logger, { httpLogger } from './utils/logger.js';
import { setupErrorHandling } from './api/middleware/errorHandler.js';
import healthRouter from './api/routes/health.js';

const env = getEnv();
const app: Express = express();

// Middleware
app.use(httpLogger);
app.use(cors({
  origin: env.FRONTEND_URL.split(','),
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Routes
app.use('/', healthRouter);

// TODO: Add other routes as we build them
// app.use('/api/auth', authRouter);
// app.use('/api/memories', memoriesRouter);
// app.use('/api/search', searchRouter);
// app.use('/api/projects', projectsRouter);
// app.use('/api/footprint', footprintRouter);

// Error handling
setupErrorHandling(app);

// Start server
const PORT = env.PORT;
const HOST = env.HOST;

app.listen(PORT, HOST, () => {
  logger.info(`Server running on http://${HOST}:${PORT}`);
  logger.info(`Environment: ${env.NODE_ENV}`);
});

export default app;
