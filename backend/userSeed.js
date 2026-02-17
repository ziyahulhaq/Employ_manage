const User = require("./models/user");
const bcrypt = require("bcrypt");
const connectToDatabase = require("./db/db");

const userRegister = async () => {
  connectToDatabase();
  try {
    const hashPassword = await bcrypt.hash("admin", 10);
    const newUser = new User({
      name: "admin",
      email: "admin@gmail.com",
      password: hashPassword,
      role: "admin",
    });

    await newUser.save();
  } catch (err) {
    console.log(err);
  }
};
userRegister();
