import { Router } from 'express';
import { TaskController } from './TaskController';

const router = Router();
const taskController = new TaskController();

router.post('/tasks', taskController.create);

export default router;
