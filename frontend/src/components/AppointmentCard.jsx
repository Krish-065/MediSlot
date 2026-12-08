const STATUS_COLORS = {
  booked: "bg-blue-100 text-blue-800 border border-blue-200",
  "checked-in": "bg-teal-100 text-teal-800 border border-teal-200",
  "in-consultation": "bg-orange-100 text-orange-800 border border-orange-200",
  completed: "bg-green-100 text-green-800 border border-green-200",
  cancelled: "bg-gray-100 text-gray-700 border border-gray-200",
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
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-mono font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
            #{appointmentNo}
          </span>
          <span className={`px-3 py-0.5 rounded-full text-xs font-bold capitalize ${badgeClass}`}>
            {status}
          </span>
          {visitType === "video" && (
            <span className="px-2.5 py-0.5 rounded-md bg-purple-100 text-purple-800 border border-purple-200 text-xs font-extrabold tracking-wide">
              VIDEO
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-slate-900">{doctorName}</h3>

        <div className="text-[15px] text-slate-600 flex flex-wrap gap-x-5 gap-y-1">
          <span>Date: <strong className="text-slate-800">{formatDateDDMMYYYY(date)}</strong></span>
          <span>Slot: <strong className="text-slate-800">{timeSlot}</strong></span>
          <span>Visit: <strong className="text-slate-800 capitalize">{visitType}</strong></span>
          <span>Fee: <strong className="text-teal-700">₹{fee}</strong></span>
        </div>
      </div>

      {status === "booked" && (
        <button
          type="button"
          onClick={() => onCancel(appointmentNo)}
          className="px-5 py-2.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-sm font-bold border border-red-200 cursor-pointer self-start sm:self-center transition-colors"
        >
          Cancel
        </button>
      )}
    </div>
  );
};

export default AppointmentCard;
