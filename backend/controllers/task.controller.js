const mongoose = require("mongoose");
const Task = require("../models/task.model");
const ApiError = require("../utils/ApiError");

exports.createTask = async (req, res, next) => {
  try {
    const existing = await Task.findOne({ title: req.body.title });
    if (existing) return next(new ApiError(400, "Task title already exists"));

    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

exports.getTasks = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;

    const query = {
      title: { $regex: search, $options: "i" },
    };

    const tasks = await Task.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Task.countDocuments(query);
    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      data: tasks,
      meta: { total, page: Number(page), limit: Number(limit), totalPages },
    });
  } catch (error) {
    next(error);
  }
};

exports.getTaskById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id))
      return next(new ApiError(400, "Invalid ID"));

    const task = await Task.findById(req.params.id);
    if (!task) return next(new ApiError(404, "Task not found"));

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id))
      return next(new ApiError(400, "Invalid ID"));

    if (req.body.title) {
      const duplicate = await Task.findOne({
        title: req.body.title,
        _id: { $ne: req.params.id },
      });
      if (duplicate)
        return next(new ApiError(400, "Task title already exists"));
    }

    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!task) return next(new ApiError(404, "Task not found"));

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id))
      return next(new ApiError(400, "Invalid ID"));

    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return next(new ApiError(404, "Task not found"));

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
