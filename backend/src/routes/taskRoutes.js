import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createTask,
  deleteTask,
  getTasks,
  markTaskStatus,
  reorderTasks,
  updateTask,
} from "../controllers/taskController.js";
import { createTaskValidator } from "../validators/taskValidators.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getTasks);
router.post("/", createTaskValidator, createTask);
router.put("/reorder", reorderTasks);
router.patch("/:id/status", markTaskStatus);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
