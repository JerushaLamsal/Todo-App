import cron from "node-cron";
import Task from "../models/Task.js";
import Notification from "../models/Notification.js";

const buildReminderMessage = (task) => {
  const dueText = task.dueDate ? new Date(task.dueDate).toLocaleString() : "soon";
  return `Reminder: ${task.title} is due ${dueText}`;
};

export const startReminderScheduler = () => {
  cron.schedule("*/2 * * * *", async () => {
    const now = new Date();

    const dueTasks = await Task.find({
      status: "Pending",
      reminderAt: { $lte: now },
      notified: false,
    });

    for (const task of dueTasks) {
      await Notification.create({
        user: task.user,
        task: task._id,
        message: buildReminderMessage(task),
      });

      task.notified = true;
      await task.save();
    }
  });
};
