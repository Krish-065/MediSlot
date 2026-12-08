import "dotenv/config";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import connectDB from "./config/mongodb.js";
import Doctor from "./models/Doctor.js";
import User from "./models/User.js";

const seed = async () => {
  try {
    await connectDB();

    await Doctor.deleteMany({});
    const doctors = await Doctor.insertMany([
      {
        name: "Dr. Aarav Mehta",
        specialization: "Cardiologist",
        consultationFee: 800,
        isAvailable: true,
      },
      {
        name: "Dr. Priya Sharma",
        specialization: "Dermatologist",
        consultationFee: 600,
        isAvailable: true,
      },
      {
        name: "Dr. Rohan Verma",
        specialization: "Orthopedic",
        consultationFee: 700,
        isAvailable: false,
      },
      {
        name: "Dr. Sneha Patel",
        specialization: "Pediatrician",
        consultationFee: 500,
        isAvailable: true,
      },
    ]);

    console.log(`Seeded ${doctors.length} doctors (including 1 unavailable).`);

    const doctorEmail = "doctor@medislot.com";
    const existingDoctorUser = await User.findOne({ email: doctorEmail });
    if (!existingDoctorUser) {
      const hashedPassword = await bcrypt.hash("Doctor@123", 10);
      await User.create({
        name: "Dr. Aarav Mehta",
        email: doctorEmail,
        password: hashedPassword,
        phone: "9876543210",
        role: "doctor",
      });
      console.log("Seeded doctor user: doctor@medislot.com / Doctor@123");
    }

    await mongoose.disconnect();
    console.log("Seed completed.");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }
};

seed();
