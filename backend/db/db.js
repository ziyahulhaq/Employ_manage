import mongoose from "mongoose";

const connectToDatabase = async () => {
  const mongoUrl = process.env.MONGODB_URL;

  if (!mongoUrl) {
    throw new Error("MONGODB_URL is missing in environment variables");
  }

  await mongoose.connect(mongoUrl);
  console.log("Database connected");
};

export default connectToDatabase;
