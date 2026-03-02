import Department from "../models/Department.js";
import Leave from "../models/Leave.js";
import Salary from "../models/Salary.js";
import User from "../models/User.js";

const getDashboardStats = async (_req, res) => {
  try {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1;
    const currentYear = currentDate.getFullYear();

    const [
      totalEmployees,
      totalDepartments,
      leaveApplied,
      leaveApproved,
      leavePending,
      leaveRejected,
      monthlySalaryResult,
    ] = await Promise.all([
      User.countDocuments({ role: "employee" }),
      Department.countDocuments(),
      Leave.countDocuments(),
      Leave.countDocuments({ status: "Approved" }),
      Leave.countDocuments({ status: "Pending" }),
      Leave.countDocuments({ status: "Rejected" }),
      Salary.aggregate([
        {
          $match: {
            month: currentMonth,
            year: currentYear,
          },
        },
        {
          $group: {
            _id: null,
            total: { $sum: "$amount" },
          },
        },
      ]),
    ]);

    const monthlySalaryTotal = monthlySalaryResult[0]?.total || 0;

    return res.status(200).json({
      totalEmployees,
      totalDepartments,
      monthlySalaryTotal,
      leaveApplied,
      leaveApproved,
      leavePending,
      leaveRejected,
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to load dashboard", error: error.message });
  }
};

export { getDashboardStats };
