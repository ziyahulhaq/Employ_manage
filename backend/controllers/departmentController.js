import Department from "../models/Department.js";
import User from "../models/User.js";

const createDepartment = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name?.trim()) {
      return res.status(400).json({ message: "Department name is required" });
    }

    const existing = await Department.findOne({ name: name.trim() });
    if (existing) {
      return res.status(409).json({ message: "Department already exists" });
    }

    const department = await Department.create({ name: name.trim() });
    return res.status(201).json({ message: "Department created", department });
  } catch (error) {
    return res.status(500).json({ message: "Failed to create department", error: error.message });
  }
};

const getDepartments = async (_req, res) => {
  try {
    const departments = await Department.find().sort({ name: 1 });
    return res.status(200).json(departments);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch departments", error: error.message });
  }
};

const deleteDepartment = async (req, res) => {
  try {
    const { id } = req.params;

    const inUse = await User.exists({ department: id });
    if (inUse) {
      return res.status(400).json({ message: "Department is assigned to employees and cannot be deleted" });
    }

    const department = await Department.findByIdAndDelete(id);
    if (!department) {
      return res.status(404).json({ message: "Department not found" });
    }

    return res.status(200).json({ message: "Department deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete department", error: error.message });
  }
};

export { createDepartment, getDepartments, deleteDepartment };
