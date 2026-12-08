import mongoose from "mongoose";
import { ALLOWED_TIME_SLOTS } from "../models/Appointment.js";

const validateAppointment = (req, res, next) => {
  const { doctorId, date, timeSlot, visitType } = req.body;

  if (!doctorId || !mongoose.isValidObjectId(doctorId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid or missing doctorId",
    });
  }

  if (!date) {
    return res.status(400).json({
      success: false,
      message: "Appointment date is required",
    });
  }

  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) {
    return res.status(400).json({
      success: false,
      message: "Invalid appointment date",
    });
  }

  const todayUtc = new Date();
  todayUtc.setUTCHours(0, 0, 0, 0);
  const requestedUtc = new Date(parsedDate);
  requestedUtc.setUTCHours(0, 0, 0, 0);

  if (requestedUtc < todayUtc) {
    return res.status(400).json({
      success: false,
      message: "Appointment date cannot be in the past",
    });
  }

  if (!timeSlot || !ALLOWED_TIME_SLOTS.includes(timeSlot)) {
    return res.status(400).json({
      success: false,
      message: `Invalid timeSlot. Allowed slots: ${ALLOWED_TIME_SLOTS.join(", ")}`,
    });
  }

  if (visitType && !["in-person", "video"].includes(visitType)) {
    return res.status(400).json({
      success: false,
      message: "visitType must be 'in-person' or 'video'",
    });
  }

  next();
};

export default validateAppointment;
