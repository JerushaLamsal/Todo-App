import { validationResult } from "express-validator";
import mongoose from "mongoose";
import Task from "../models/Task.js";

const buildFilter = (query, userId) => {
  const filter = { user: userId };

  if (query.search) {
    filter.$or = [
      { title: { $regex: query.search, $options: "i" } },
      { description: { $regex: query.search, $options: "i" } },
    ];
  }

  if (query.priority) {
    filter.priority = query.priority;
  }

  if (query.status) {
    filter.status = query.status;
  }

  if (query.project && mongoose.isValidObjectId(query.project)) {
    filter.project = query.project;
  }

  return filter;
};

const buildSort = (sortBy) => {
  const sortMap = {
    dueDate: { dueDate: 1, createdAt: -1 },
    priority: { priority: -1, createdAt: -1 },
    completion: { status: 1, createdAt: -1 },
    createdAt: { createdAt: -1 },
    order: { order: 1, createdAt: -1 },
  };

  return sortMap[sortBy] || sortMap.order;
};

export const getTasks = async (req, res, next) => {
  try {
    const filter = buildFilter(req.query, req.user._id);
    const sort = buildSort(req.query.sortBy);

    const tasks = await Task.find(filter).populate("project", "name color").sort(sort);

    return res.status(200).json({ tasks });
  } catch (error) {
    return next(error);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const maxOrderTask = await Task.findOne({ user: req.user._id }).sort({ order: -1 });

    const task = await Task.create({
      ...req.body,
      user: req.user._id,
      order: maxOrderTask ? maxOrderTask.order + 1 : 1,
    });

    return res.status(201).json({ task });
  } catch (error) {
    return next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({ task });
  } catch (error) {
    return next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({ message: "Task deleted" });
  } catch (error) {
    return next(error);
  }
};

export const reorderTasks = async (req, res, next) => {
  try {
    const { orderedTaskIds } = req.body;

    if (!Array.isArray(orderedTaskIds)) {
      return res.status(400).json({ message: "orderedTaskIds must be an array" });
    }

    const bulkOps = orderedTaskIds.map((taskId, index) => ({
      updateOne: {
        filter: { _id: taskId, user: req.user._id },
        update: { order: index + 1 },
      },
    }));

    if (bulkOps.length > 0) {
      await Task.bulkWrite(bulkOps);
    }

    const tasks = await Task.find({ user: req.user._id }).populate("project", "name color").sort({ order: 1 });

    return res.status(200).json({ tasks });
  } catch (error) {
    return next(error);
  }
};

export const markTaskStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Completed"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { status },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({ task });
  } catch (error) {
    return next(error);
  }
};
