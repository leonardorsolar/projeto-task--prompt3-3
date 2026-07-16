import { pool } from '../database/connection';
import { TaskRepository } from '../../modules/tasks/TaskRepository';
import { TaskService } from '../../modules/tasks/TaskService';
import { TaskController } from '../../modules/tasks/TaskController';

const taskRepository = new TaskRepository(pool);
const taskService = new TaskService(taskRepository);
const taskController = new TaskController(taskService);

export { taskRepository, taskService, taskController };
