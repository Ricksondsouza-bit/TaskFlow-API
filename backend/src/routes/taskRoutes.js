import express from 'express';
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  updateTask
} from '../controllers/taskController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import roleMiddleware from '../middleware/roleMiddleware.js';
import {
  createTaskValidator,
  taskIdValidator,
  updateTaskValidator,
  validateRequest
} from '../validators/taskValidator.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/', getTasks);
router.post('/', createTaskValidator, validateRequest, createTask);
router.get('/admin/all', roleMiddleware('admin'), (req, res, next) => {
  req.isAdminAllTasks = true;
  return getTasks(req, res, next);
});
router.get('/:id', taskIdValidator, validateRequest, getTaskById);
router.put('/:id', updateTaskValidator, validateRequest, updateTask);
router.delete('/:id', taskIdValidator, validateRequest, deleteTask);

export default router;
