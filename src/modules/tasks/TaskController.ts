import { Request, Response, NextFunction } from 'express';
import { TaskService } from './TaskService';
import { CreateTaskDTO } from './TaskDTO';

export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      console.log(`[Controller] Request recebida: POST ${req.path}`);

      const dto: CreateTaskDTO = {
        titulo: req.body.titulo,
        descricao: req.body.descricao,
        responsavel: req.body.responsavel,
      };

      const task = await this.taskService.createTask(dto, req.path);

      console.log(`[Controller] Tarefa criada: ${task.id}`);
      res.status(201).json(task);
    } catch (error) {
      next(error);
    }
  };
}
