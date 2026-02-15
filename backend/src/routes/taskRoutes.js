import express from 'express';
import validator from '../middlewares/validator.js';
import { createTask, getAllTasks, getTaskById, updateTask, deleteTask } from '../controllers/taskController.js';
import{createTaskSchema, updateTaskSchema} from '../validators/taskValidators.js';
import { checkTaskOwnership } from '../middlewares/ownership.js';
import { requireAuth } from '../middlewares/auth.js';
import { authorizeRoles } from '../middlewares/role.js';

const router = express.Router();

router.post('/', requireAuth, validator(createTaskSchema), createTask);
router.get('/', requireAuth, authorizeRoles('admin'), getAllTasks);
router.get('/:id', requireAuth, checkTaskOwnership, getTaskById);
router.put('/:id', requireAuth, checkTaskOwnership, validator(updateTaskSchema), updateTask);
router.delete('/:id', requireAuth, checkTaskOwnership, deleteTask);

export default router;
