const mongoose = require("mongoose");
const Task = require("../models/task.model");
const AppError = require("../config/AppError");

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const getAllTasks = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const filter = search ? { title: { $regex: search, $options: "i" } } : {};

    const [tasks, total] = await Promise.all([
      Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Task.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      data: tasks,
    });
  } catch (err) {
    next(err);
  }
};

const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return next(new AppError("Invalid task ID", 400));

    const task = await Task.findById(id);
    if (!task) return next(new AppError("Task not found", 404));

    res.status(200).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

const createTask = async (req, res, next) => {
  try {
    const existing = await Task.findOne({ title: req.body.title.trim() });
    if (existing)
      return next(new AppError("A task with this title already exists", 409));

    const task = await Task.create(req.body);
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return next(new AppError("Invalid task ID", 400));

    if (req.body.title) {
      const existing = await Task.findOne({
        title: req.body.title.trim(),
        _id: { $ne: id },
      });
      if (existing)
        return next(new AppError("A task with this title already exists", 409));
    }

    const task = await Task.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!task) return next(new AppError("Task not found", 404));

    res.status(200).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return next(new AppError("Invalid task ID", 400));

    const task = await Task.findByIdAndDelete(id);
    if (!task) return next(new AppError("Task not found", 404));

    res
      .status(200)
      .json({ success: true, message: "Task deleted successfully" });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
