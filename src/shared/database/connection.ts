import { Pool, PoolConfig } from 'pg';
import { env } from '../config/env';

const poolConfig: PoolConfig = {
  host: env.db.host,
  port: env.db.port,
  user: env.db.user,
  password: env.db.password,
  database: env.db.database,
  min: env.db.pool.min,
  max: env.db.pool.max,
};

export const pool = new Pool(poolConfig);

pool.on('error', (err) => {
  console.error('[Database] Unexpected error on idle client:', err);
  process.exit(-1);
});

export const connectDatabase = async (): Promise<void> => {
  try {
    const client = await pool.connect();
    console.log('[Database] Connected to PostgreSQL successfully');
    client.release();
  } catch (error) {
    console.error('[Database] Error connecting to PostgreSQL:', error);
    throw error;
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  try {
    await pool.end();
    console.log('[Database] Disconnected from PostgreSQL');
  } catch (error) {
    console.error('[Database] Error disconnecting from PostgreSQL:', error);
    throw error;
  }
};
