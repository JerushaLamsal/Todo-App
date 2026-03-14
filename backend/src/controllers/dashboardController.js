import Task from "../models/Task.js";
import Notification from "../models/Notification.js";

export const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalTasks,
      completedTasks,
      pendingTasks,
      overdueTasks,
      dueTodayTasks,
      highPriorityTasks,
      unreadNotifications,
    ] = await Promise.all([
      Task.countDocuments({ user: req.user._id }),
      Task.countDocuments({ user: req.user._id, status: "Completed" }),
      Task.countDocuments({ user: req.user._id, status: "Pending" }),
      Task.countDocuments({
        user: req.user._id,
        status: "Pending",
        dueDate: { $lt: new Date() },
      }),
      Task.countDocuments({
        user: req.user._id,
        status: "Pending",
        dueDate: {
          $gte: new Date(new Date().setHours(0, 0, 0, 0)),
          $lte: new Date(new Date().setHours(23, 59, 59, 999)),
        },
      }),
      Task.countDocuments({ user: req.user._id, status: "Pending", priority: "High" }),
      Notification.countDocuments({ user: req.user._id, read: false }),
    ]);

    const completionRate = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    return res.status(200).json({
      stats: {
        totalTasks,
        completedTasks,
        pendingTasks,
        overdueTasks,
        dueTodayTasks,
        highPriorityTasks,
        unreadNotifications,
        completionRate,
      },
    });
  } catch (error) {
    return next(error);
  }
};

export const getNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({ user: req.user._id })
      .populate("task", "title dueDate")
      .sort({ createdAt: -1 })
      .limit(20);

    return res.status(200).json({ notifications });
  } catch (error) {
    return next(error);
  }
};

export const markNotificationRead = async (req, res, next) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { read: true },
      { new: true }
    );

    if (!notification) {
      return res.status(404).json({ message: "Notification not found" });
    }

    return res.status(200).json({ notification });
  } catch (error) {
    return next(error);
  }
};
