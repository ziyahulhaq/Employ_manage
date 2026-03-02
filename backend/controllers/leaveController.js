import Leave from "../models/Leave.js";
import User from "../models/User.js";

const applyLeave = async (req, res) => {
  try {
    const { fromDate, toDate, reason } = req.body;

    if (!fromDate || !toDate || !reason) {
      return res.status(400).json({ message: "fromDate, toDate and reason are required" });
    }

    const leave = await Leave.create({
      employee: req.user._id,
      employeeId: req.user.employeeId,
      fromDate,
      toDate,
      reason,
    });

    return res.status(201).json({ message: "Leave applied successfully", leave });
  } catch (error) {
    return res.status(500).json({ message: "Failed to apply leave", error: error.message });
  }
};

const getMyLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ employee: req.user._id }).sort({ createdAt: -1 });
    return res.status(200).json(leaves);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch leave history", error: error.message });
  }
};

const getAllLeaves = async (req, res) => {
  try {
    const status = req.query.status;
    const query = status ? { status } : {};

    const leaves = await Leave.find(query)
      .populate("employee", "name employeeId designation")
      .sort({ createdAt: -1 });

    return res.status(200).json(leaves);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch leaves", error: error.message });
  }
};

const updateLeaveStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({ message: "Status must be Approved or Rejected" });
    }

    const leave = await Leave.findById(id);
    if (!leave) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    leave.status = status;
    await leave.save();

    return res.status(200).json({ message: `Leave ${status.toLowerCase()}`, leave });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update leave status", error: error.message });
  }
};

const applyLeaveForEmployee = async (req, res) => {
  try {
    const { employeeId, fromDate, toDate, reason } = req.body;

    if (!employeeId || !fromDate || !toDate || !reason) {
      return res.status(400).json({ message: "employeeId, fromDate, toDate and reason are required" });
    }

    const employee = await User.findById(employeeId);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const leave = await Leave.create({
      employee: employee._id,
      employeeId: employee.employeeId,
      fromDate,
      toDate,
      reason,
    });

    return res.status(201).json({ message: "Leave applied", leave });
  } catch (error) {
    return res.status(500).json({ message: "Failed to apply leave", error: error.message });
  }
};

export { applyLeave, getMyLeaves, getAllLeaves, updateLeaveStatus, applyLeaveForEmployee };
