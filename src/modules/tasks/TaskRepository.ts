import { Pool } from 'pg';
import { Task } from './TaskModel';
import { CreateTaskDTO } from './TaskDTO';
import { DatabaseException } from '../../shared/errors/AppError';

export class TaskRepository {
  private readonly table = 'tarefas';

  constructor(private readonly pool: Pool) {}

  async create(data: CreateTaskDTO): Promise<Task> {
    const query = `
      INSERT INTO ${this.table} (titulo, descricao, responsavel)
      VALUES ($1, $2, $3)
      RETURNING *
    `;

    try {
      const result = await this.pool.query(query, [
        data.titulo,
        data.descricao || null,
        data.responsavel,
      ]);
      return result.rows[0];
    } catch (error) {
      throw new DatabaseException(
        'inserir tarefa',
        '/api/v1/tasks',
        error as Error
      );
    }
  }

  async findById(id: string): Promise<Task | null> {
    const query = `SELECT * FROM ${this.table} WHERE id = $1`;

    try {
      const result = await this.pool.query(query, [id]);
      return result.rows[0] || null;
    } catch (error) {
      throw new DatabaseException(
        'buscar tarefa',
        '/api/v1/tasks',
        error as Error
      );
    }
  }

  async findAll(): Promise<Task[]> {
    const query = `SELECT * FROM ${this.table}`;

    try {
      const result = await this.pool.query(query);
      return result.rows;
    } catch (error) {
      throw new DatabaseException(
        'consultar tarefas',
        '/api/v1/tasks',
        error as Error
      );
    }
  }
}
