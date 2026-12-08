import NodeCache from "node-cache";
import Doctor from "../models/Doctor.js";

const doctorCache = new NodeCache({ stdTTL: 60 });
const CACHE_KEY = "doctors:all";

export const getDoctors = async (req, res, next) => {
  try {
    const cached = doctorCache.get(CACHE_KEY);
    if (cached) {
      res.set("X-Cache", "HIT");
      return res.status(200).json({
        success: true,
        doctors: cached,
      });
    }

    const doctors = await Doctor.find().sort({ name: 1 }).lean();
    doctorCache.set(CACHE_KEY, doctors);
    res.set("X-Cache", "MISS");
    return res.status(200).json({
      success: true,
      doctors,
    });
  } catch (error) {
    next(error);
  }
};

export const toggleDoctorAvailability = async (req, res, next) => {
  try {
    const { id } = req.params;
    const doctor = await Doctor.findById(id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    doctor.isAvailable = !doctor.isAvailable;
    await doctor.save();

    doctorCache.del(CACHE_KEY);

    return res.status(200).json({
      success: true,
      message: "Doctor availability updated",
      doctor,
    });
  } catch (error) {
    next(error);
  }
};
