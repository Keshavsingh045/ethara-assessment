import express from 'express';
const router = express.Router();
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} from '../controllers/taskController.js';
import { protect, admin } from '../middlewares/authMiddleware.js';

router.route('/').get(protect, getTasks).post(protect, admin, createTask);
router
  .route('/:id')
  .put(protect, updateTask)
  .delete(protect, admin, deleteTask);

export default router;
