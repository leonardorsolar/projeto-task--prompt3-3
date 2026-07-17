import { Router } from 'express';
import { taskController } from '../../shared/container';

const router = Router();

router.post('/tasks', taskController.create);
router.get('/tasks', taskController.list);

export default router;
