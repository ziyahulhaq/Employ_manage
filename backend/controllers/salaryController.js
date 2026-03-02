import Salary from "../models/Salary.js";
import User from "../models/User.js";

const addSalaryRecord = async (req, res) => {
  try {
    const { employeeId, month, year, amount } = req.body;

    if (!employeeId || !month || !year || !amount) {
      return res.status(400).json({ message: "employeeId, month, year and amount are required" });
    }

    const employee = await User.findById(employeeId);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const salary = await Salary.findOneAndUpdate(
      {
        employee: employee._id,
        month: Number(month),
        year: Number(year),
      },
      {
        employee: employee._id,
        employeeId: employee.employeeId,
        month: Number(month),
        year: Number(year),
        amount: Number(amount),
      },
      { new: true, upsert: true, setDefaultsOnInsert: true },
    );

    return res.status(201).json({ message: "Salary record saved", salary });
  } catch (error) {
    return res.status(500).json({ message: "Failed to save salary record", error: error.message });
  }
};

const getSalaryHistory = async (req, res) => {
  try {
    const { employeeId } = req.params;

    const salaries = await Salary.find({ employee: employeeId })
      .sort({ year: -1, month: -1 })
      .populate("employee", "name employeeId");

    return res.status(200).json(salaries);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch salary history", error: error.message });
  }
};

const getMySalaryHistory = async (req, res) => {
  try {
    const salaries = await Salary.find({ employee: req.user._id }).sort({ year: -1, month: -1 });
    return res.status(200).json(salaries);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch salary history", error: error.message });
  }
};

export { addSalaryRecord, getSalaryHistory, getMySalaryHistory };
