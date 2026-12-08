import appointmentEvents from "../events/appointmentEvents.js";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

appointmentEvents.on("appointment-booked", async (payload) => {
  try {
    const { appointmentNo, doctorName, date, timeSlot } = payload;
    console.log(
      `[REMINDER] start ${new Date().toISOString()} - Sending SMS for ${appointmentNo} with ${doctorName} on ${new Date(date).toISOString().split("T")[0]} at ${timeSlot}`
    );
    await sleep(2000);
    console.log(
      `[REMINDER] done ${new Date().toISOString()} - SMS sent for ${appointmentNo}`
    );
  } catch (error) {
    console.error("[REMINDER] error:", error.message);
  }
});
