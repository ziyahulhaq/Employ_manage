import express from "express";
import {
  createDepartment,
  deleteDepartment,
  getDepartments,
} from "../controllers/departmentController.js";
import { authenticateToken, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authenticateToken);
router.get("/", getDepartments);
router.post("/", authorizeRoles("admin"), createDepartment);
router.delete("/:id", authorizeRoles("admin"), deleteDepartment);

export default router;
