import bcrypt from "bcrypt";
import mongoose from "mongoose";
import Department from "../models/Department.js";
import Leave from "../models/Leave.js";
import Salary from "../models/Salary.js";
import User from "../models/User.js";

const normalizeUser = (userDoc) => ({
  _id: userDoc._id,
  name: userDoc.name,
  email: userDoc.email,
  employeeId: userDoc.employeeId,
  role: userDoc.role,
  gender: userDoc.gender,
  maritalStatus: userDoc.maritalStatus,
  designation: userDoc.designation,
  department: userDoc.department,
  salary: userDoc.salary,
  dob: userDoc.dob,
  image: userDoc.image,
  createdAt: userDoc.createdAt,
  updatedAt: userDoc.updatedAt,
});

const createEmployee = async (req, res) => {
  try {
    const {
      name,
      email,
      employeeId,
      password,
      role,
      gender,
      maritalStatus,
      designation,
      department,
      salary,
      dob,
    } = req.body;

    if (!name || !email || !employeeId || !password) {
      return res.status(400).json({ message: "name, email, employeeId and password are required" });
    }

    const existingUser = await User.findOne({
      $or: [{ email: email.toLowerCase() }, { employeeId }],
    });

    if (existingUser) {
      return res.status(409).json({ message: "Email or Employee ID already exists" });
    }

    if (department) {
      const dept = await Department.findById(department);
      if (!dept) {
        return res.status(400).json({ message: "Invalid department" });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const image = req.file ? `/uploads/${req.file.filename}` : "";

    const newUser = await User.create({
      name,
      email: email.toLowerCase(),
      employeeId,
      password: hashedPassword,
      role: role || "employee",
      gender,
      maritalStatus,
      designation,
      department: department || undefined,
      salary: Number(salary) || 0,
      dob: dob || undefined,
      image,
    });

    const created = await User.findById(newUser._id)
      .select("-password")
      .populate("department", "name");

    return res.status(201).json({ message: "Employee created", employee: normalizeUser(created) });
  } catch (error) {
    return res.status(500).json({ message: "Failed to create employee", error: error.message });
  }
};

const getEmployees = async (req, res) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.max(Number(req.query.limit) || 10, 1);
    const skip = (page - 1) * limit;

    const search = req.query.search?.trim();
    const query = { role: { $in: ["admin", "employee"] } };

    if (search) {
      query.employeeId = { $regex: search, $options: "i" };
    }

    const [employees, total] = await Promise.all([
      User.find(query)
        .select("-password")
        .populate("department", "name")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      User.countDocuments(query),
    ]);

    return res.status(200).json({
      data: employees.map(normalizeUser),
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch employees", error: error.message });
  }
};

const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid employee id" });
    }

    const employee = await User.findById(id).select("-password").populate("department", "name");

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    return res.status(200).json(normalizeUser(employee));
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch employee", error: error.message });
  }
};

const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid employee id" });
    }

    const {
      name,
      email,
      employeeId,
      password,
      role,
      gender,
      maritalStatus,
      designation,
      department,
      salary,
      dob,
    } = req.body;

    const employee = await User.findById(id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    if (email && email.toLowerCase() !== employee.email) {
      const exists = await User.findOne({ email: email.toLowerCase(), _id: { $ne: id } });
      if (exists) {
        return res.status(409).json({ message: "Email already in use" });
      }
      employee.email = email.toLowerCase();
    }

    if (employeeId && employeeId !== employee.employeeId) {
      const exists = await User.findOne({ employeeId, _id: { $ne: id } });
      if (exists) {
        return res.status(409).json({ message: "Employee ID already in use" });
      }
      employee.employeeId = employeeId;
    }

    if (department) {
      const dept = await Department.findById(department);
      if (!dept) {
        return res.status(400).json({ message: "Invalid department" });
      }
      employee.department = department;
    }

    if (req.file) {
      employee.image = `/uploads/${req.file.filename}`;
    }

    if (name) employee.name = name;
    if (password) employee.password = await bcrypt.hash(password, 10);
    if (role) employee.role = role;
    if (gender) employee.gender = gender;
    if (maritalStatus) employee.maritalStatus = maritalStatus;
    if (designation) employee.designation = designation;
    if (salary !== undefined) employee.salary = Number(salary);
    if (dob) employee.dob = dob;

    await employee.save();

    const updated = await User.findById(employee._id)
      .select("-password")
      .populate("department", "name");

    return res.status(200).json({ message: "Employee updated", employee: normalizeUser(updated) });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update employee", error: error.message });
  }
};

const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid employee id" });
    }

    const employee = await User.findByIdAndDelete(id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    await Promise.all([
      Leave.deleteMany({ employee: id }),
      Salary.deleteMany({ employee: id }),
    ]);

    return res.status(200).json({ message: "Employee deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete employee", error: error.message });
  }
};

export { createEmployee, getEmployees, getEmployeeById, updateEmployee, deleteEmployee };
