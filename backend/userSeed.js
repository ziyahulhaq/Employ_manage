import bcrypt from "bcrypt";
import connectToDatabase from "./db/db.js";
import Department from "./models/Department.js";
import User from "./models/User.js";

const seedAdmin = async () => {
  try {
    await connectToDatabase();

    const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "Admin@123";

    let defaultDepartment = await Department.findOne({ name: "Administration" });
    if (!defaultDepartment) {
      defaultDepartment = await Department.create({ name: "Administration" });
    }

    const existingAdmin = await User.findOne({ email: adminEmail.toLowerCase() });
    if (existingAdmin) {
      console.log("Admin already exists");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    await User.create({
      name: "Admin",
      email: adminEmail.toLowerCase(),
      employeeId: "ADMIN001",
      password: hashedPassword,
      role: "admin",
      gender: "Other",
      maritalStatus: "Single",
      designation: "System Administrator",
      department: defaultDepartment._id,
      salary: 0,
    });

    console.log("Admin user created successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seedAdmin();
