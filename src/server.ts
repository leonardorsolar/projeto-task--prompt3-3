import app from './app';
import { env } from './shared/config/env';
import { connectDatabase } from './shared/database/connection';

const startServer = async (): Promise<void> => {
  try {
    await connectDatabase();

    app.listen(env.port, () => {
      console.log(`[Server] Running on port ${env.port}`);
      console.log(`[Server] Environment: ${env.node}`);
    });
  } catch (error) {
    console.error('[Server] Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
