import express from "express";
import {
  createEmployee,
  deleteEmployee,
  getEmployeeById,
  getEmployees,
  updateEmployee,
} from "../controllers/employeeController.js";
import { authenticateToken, authorizeRoles } from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.use(authenticateToken);

router.get("/", authorizeRoles("admin"), getEmployees);
router.get("/:id", authorizeRoles("admin"), getEmployeeById);
router.post("/", authorizeRoles("admin"), upload.single("image"), createEmployee);
router.put("/:id", authorizeRoles("admin"), upload.single("image"), updateEmployee);
router.delete("/:id", authorizeRoles("admin"), deleteEmployee);

export default router;
