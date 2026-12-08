const STATUS_COLORS = {
  booked: "bg-blue-100 text-blue-800",
  "checked-in": "bg-teal-100 text-teal-800",
  "in-consultation": "bg-orange-100 text-orange-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-gray-100 text-gray-700",
};

const formatDateDDMMYYYY = (value) => {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  const day = String(d.getUTCDate()).padStart(2, "0");
  const month = String(d.getUTCMonth() + 1).padStart(2, "0");
  const year = d.getUTCFullYear();
  return `${day}/${month}/${year}`;
};

const AppointmentCard = ({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel,
}) => {
  const badgeClass = STATUS_COLORS[status] || "bg-gray-100 text-gray-700";

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-slate-500">#{appointmentNo}</span>
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${badgeClass}`}>
            {status}
          </span>
          {visitType === "video" && (
            <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 text-xs font-bold tracking-wide">
              VIDEO
            </span>
          )}
        </div>

        <h3 className="text-base font-semibold text-slate-800">{doctorName}</h3>

        <div className="text-sm text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
          <span>Date: {formatDateDDMMYYYY(date)}</span>
          <span>Slot: {timeSlot}</span>
          <span>Visit: {visitType}</span>
          <span className="font-medium text-slate-800">Fee: ₹{fee}</span>
        </div>
      </div>

      {status === "booked" && (
        <button
          type="button"
          onClick={() => onCancel(appointmentNo)}
          className="px-4 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-sm font-medium border border-red-200 cursor-pointer self-start sm:self-center"
        >
          Cancel
        </button>
      )}
    </div>
  );
};

export default AppointmentCard;
