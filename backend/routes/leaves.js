import express from "express";
import {
  applyLeave,
  applyLeaveForEmployee,
  getAllLeaves,
  getMyLeaves,
  updateLeaveStatus,
} from "../controllers/leaveController.js";
import { authenticateToken, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authenticateToken);

router.post("/apply", applyLeave);
router.get("/my", getMyLeaves);
router.get("/", authorizeRoles("admin"), getAllLeaves);
router.post("/apply-for-employee", authorizeRoles("admin"), applyLeaveForEmployee);
router.patch("/:id/status", authorizeRoles("admin"), updateLeaveStatus);

export default router;
