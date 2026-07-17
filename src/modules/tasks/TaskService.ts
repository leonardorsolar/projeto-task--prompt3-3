import { TaskRepository } from './TaskRepository';
import { CreateTaskDTO, TaskResponseDTO } from './TaskDTO';
import { InvalidDataException } from '../../shared/errors/AppError';

export class TaskService {
  constructor(private readonly taskRepository: TaskRepository) {}

  async createTask(
    data: CreateTaskDTO,
    path: string
  ): Promise<TaskResponseDTO> {
    this.validateRequiredFields(data, path);

    const task = await this.taskRepository.create({
      titulo: data.titulo.trim(),
      descricao: data.descricao?.trim() || null,
      responsavel: data.responsavel.trim(),
    });

    console.log(`[Service] Tarefa criada com sucesso: ${task.id}`);

    return {
      id: task.id,
      titulo: task.titulo,
      descricao: task.descricao,
      responsavel: task.responsavel,
      status: task.status,
      created_at: task.created_at,
      updated_at: task.updated_at,
    };
  }

  async listAll(): Promise<TaskResponseDTO[]> {
    const tasks = await this.taskRepository.findAll();

    console.log(`[Service] Listagem executada: ${tasks.length} tarefa(s) retornada(s)`);

    return tasks.map((task) => ({
      id: task.id,
      titulo: task.titulo,
      descricao: task.descricao,
      responsavel: task.responsavel,
      status: task.status,
      created_at: task.created_at,
      updated_at: task.updated_at,
    }));
  }

  private validateRequiredFields(data: CreateTaskDTO, path: string): void {
    if (!data.titulo || data.titulo.trim().length === 0) {
      throw new InvalidDataException('titulo', path);
    }

    if (!data.responsavel || data.responsavel.trim().length === 0) {
      throw new InvalidDataException('responsavel', path);
    }
  }
}
