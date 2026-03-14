import { body } from "express-validator";

export const createTaskValidator = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("priority")
    .optional()
    .isIn(["Low", "Medium", "High"])
    .withMessage("Priority must be Low, Medium, or High"),
  body("status")
    .optional()
    .isIn(["Pending", "Completed"])
    .withMessage("Status must be Pending or Completed"),
  body("dueDate").optional().isISO8601().withMessage("dueDate must be a valid date"),
  body("reminderAt")
    .optional()
    .isISO8601()
    .withMessage("reminderAt must be a valid date"),
];
