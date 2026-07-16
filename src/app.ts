import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './shared/docs/swagger.json';
import taskRoutes from './modules/tasks/TaskRoutes';
import { errorHandler } from './shared/middlewares/errorHandler';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/api/v1', taskRoutes);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use(errorHandler);

export default app;
