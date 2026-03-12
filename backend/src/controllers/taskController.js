'use strict';

const { Op } = require('sequelize');
const { Task } = require('../models');
const logger = require('../config/logger');

const getAllTasks = async (req, res, next) => {
  try {
    const { status, priority, search, page = 1, limit = 20 } = req.query;
    const where = { userId: req.user.id };

    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const offset = (parseInt(page) - 1) * parseInt(limit);
    const { count, rows } = await Task.findAndCountAll({
      where,
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset,
    });

    res.json({
      success: true,
      data: {
        tasks: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          pages: Math.ceil(count / parseInt(limit)),
          limit: parseInt(limit),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.json({ success: true, data: { task } });
  } catch (error) {
    next(error);
  }
};

const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;
    const task = await Task.create({
      title,
      description: description || null,
      status: status || 'todo',
      priority: priority || 'medium',
      dueDate: dueDate || null,   // empty string → null
      userId: req.user.id,
    });
    logger.info(`Task created: ${task.id} by user ${req.user.id}`);
    res.status(201).json({ success: true, message: 'Task created', data: { task } });
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    const { title, description, status, priority, dueDate } = req.body;
    await task.update({
      ...(title !== undefined && { title }),
      ...(description !== undefined && { description: description || null }),
      ...(status !== undefined && { status }),
      ...(priority !== undefined && { priority }),
      ...(dueDate !== undefined && { dueDate: dueDate || null }),  // empty string → null
    });

    logger.info(`Task updated: ${task.id} by user ${req.user.id}`);
    res.json({ success: true, message: 'Task updated', data: { task } });
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    await task.destroy();
    logger.info(`Task deleted: ${req.params.id} by user ${req.user.id}`);
    res.json({ success: true, message: 'Task deleted' });
  } catch (error) {
    next(error);
  }
};

const getTaskStats = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const [todo, in_progress, done] = await Promise.all([
      Task.count({ where: { userId, status: 'todo' } }),
      Task.count({ where: { userId, status: 'in_progress' } }),
      Task.count({ where: { userId, status: 'done' } }),
    ]);
    res.json({ success: true, data: { stats: { todo, in_progress, done, total: todo + in_progress + done } } });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask, getTaskStats };
