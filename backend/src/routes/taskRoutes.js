'use strict';

const express = require('express');
const { body, param } = require('express-validator');
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getTaskStats,
} = require('../controllers/taskController');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

const router = express.Router();

router.use(authenticate);

router.get('/stats', getTaskStats);
router.get('/', getAllTasks);

router.get(
  '/:id',
  [param('id').isUUID().withMessage('Invalid task ID'), validate],
  getTaskById
);

router.post(
  '/',
  [
    body('title').trim().notEmpty().isLength({ max: 200 }).withMessage('Title required (max 200 chars)'),
    body('description').optional().trim(),
    body('status').optional().isIn(['todo', 'in_progress', 'done']).withMessage('Invalid status'),
    body('priority').optional().isIn(['low', 'medium', 'high']).withMessage('Invalid priority'),
    body('dueDate').optional({ nullable: true, checkFalsy: true }).isDate().withMessage('Invalid date format'),
    validate,
  ],
  createTask
);

router.put(
  '/:id',
  [
    param('id').isUUID().withMessage('Invalid task ID'),
    body('title').optional().trim().notEmpty().isLength({ max: 200 }),
    body('status').optional().isIn(['todo', 'in_progress', 'done']),
    body('priority').optional().isIn(['low', 'medium', 'high']),
    body('dueDate').optional({ nullable: true, checkFalsy: true }).isDate().withMessage('Invalid date format'),
    validate,
  ],
  updateTask
);

router.delete(
  '/:id',
  [param('id').isUUID().withMessage('Invalid task ID'), validate],
  deleteTask
);

module.exports = router;
