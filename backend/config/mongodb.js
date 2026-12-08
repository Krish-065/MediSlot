import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGO_URI is not defined in environment variables");
  }
  mongoose.connection.on("connected", () => {
    console.log("MediSlot MongoDB Connected");
  });
  await mongoose.connect(uri);
};

export default connectDB;
