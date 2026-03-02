import express from "express";
import {
  addSalaryRecord,
  getMySalaryHistory,
  getSalaryHistory,
} from "../controllers/salaryController.js";
import { authenticateToken, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authenticateToken);
router.get("/my", getMySalaryHistory);
router.get("/:employeeId", authorizeRoles("admin"), getSalaryHistory);
router.post("/", authorizeRoles("admin"), addSalaryRecord);

export default router;
