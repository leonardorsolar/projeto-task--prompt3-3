import { Router } from 'express';
import { taskController } from '../../shared/container';

const router = Router();

router.post('/tasks', taskController.create);

export default router;
