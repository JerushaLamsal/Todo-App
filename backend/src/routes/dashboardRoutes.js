import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getDashboardStats,
  getNotifications,
  markNotificationRead,
} from "../controllers/dashboardController.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/stats", getDashboardStats);
router.get("/notifications", getNotifications);
router.patch("/notifications/:id/read", markNotificationRead);

export default router;
