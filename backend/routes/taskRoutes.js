const express = require('express');
const {
  createTask,
  getTasks,
  getTaskStats,
  getTaskById,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const {
  createTaskValidator,
  updateTaskValidator,
  taskIdValidator,
} = require('../validators/taskValidator');
const validateMiddleware = require('../middleware/validateMiddleware');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.post('/', createTaskValidator, validateMiddleware, createTask);
router.get('/', getTasks);
router.get('/stats', getTaskStats);
router.get('/:id', taskIdValidator, validateMiddleware, getTaskById);
router.put('/:id', updateTaskValidator, validateMiddleware, updateTask);
router.delete('/:id', taskIdValidator, validateMiddleware, deleteTask);

module.exports = router;
