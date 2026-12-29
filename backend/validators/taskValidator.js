const { body, param } = require('express-validator');

const taskStatuses = ['Pending', 'In Progress', 'Completed'];
const taskPriorities = ['Low', 'Medium', 'High'];

const createTaskValidator = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
  body('description')
    .optional({ nullable: true })
    .trim()
    .isLength({ max: 1000 }).withMessage('Description cannot exceed 1000 characters'),
  body('status')
    .optional()
    .isIn(taskStatuses).withMessage('Status must be Pending, In Progress, or Completed'),
  body('priority')
    .optional()
    .isIn(taskPriorities).withMessage('Priority must be Low, Medium, or High'),
  body('dueDate')
    .optional({ nullable: true })
    .isISO8601().withMessage('Due date must be a valid date'),
];

const updateTaskValidator = [
  body('title')
    .optional()
    .trim()
    .notEmpty().withMessage('Title cannot be empty')
    .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
  body('description')
    .optional({ nullable: true })
    .trim()
    .isLength({ max: 1000 }).withMessage('Description cannot exceed 1000 characters'),
  body('status')
    .optional()
    .isIn(taskStatuses).withMessage('Status must be Pending, In Progress, or Completed'),
  body('priority')
    .optional()
    .isIn(taskPriorities).withMessage('Priority must be Low, Medium, or High'),
  body('dueDate')
    .optional({ nullable: true })
    .isISO8601().withMessage('Due date must be a valid date'),
  param('id').isMongoId().withMessage('Invalid task ID'),
];

const taskIdValidator = [
  param('id').isMongoId().withMessage('Invalid task ID'),
];

module.exports = { createTaskValidator, updateTaskValidator, taskIdValidator, taskStatuses, taskPriorities };
