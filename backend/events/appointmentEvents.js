import { EventEmitter } from "events";

class AppointmentEvents extends EventEmitter {}

const appointmentEvents = new AppointmentEvents();

export default appointmentEvents;
