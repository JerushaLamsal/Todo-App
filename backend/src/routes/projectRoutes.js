import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createProject,
  deleteProject,
  getProjects,
  updateProject,
} from "../controllers/projectController.js";
import { createProjectValidator } from "../validators/projectValidators.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getProjects);
router.post("/", createProjectValidator, createProject);
router.put("/:id", updateProject);
router.delete("/:id", deleteProject);

export default router;
