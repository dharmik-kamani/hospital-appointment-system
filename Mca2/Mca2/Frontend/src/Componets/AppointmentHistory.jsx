import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const AppointmentHistory = () => {
  const token = localStorage.getItem("token");
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/user/appointments/history", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (response.ok && data.success) {
          setAppointments(data.appointments);
        }
      } catch (err) {
        console.error("Error fetching history:", err);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchHistory();
  }, [token]);

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Title Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Appointment History</h1>
            <p className="text-slate-500 mt-1">Review your past and upcoming clinic bookings.</p>
          </div>
          <Link
            to="/Appointment"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl transition duration-300 shadow-md text-sm"
          >
            + New Appointment
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12 text-slate-500 font-medium">Loading history...</div>
        ) : appointments.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-200 text-center">
            <p className="text-slate-500 text-lg mb-4">You haven't scheduled any appointments yet.</p>
            <Link
              to="/Appointment"
              className="text-blue-600 font-bold hover:underline"
            >
              Book your first appointment now
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {appointments.map((app) => (
              <div
                key={app._id}
                className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 hover:shadow-lg transition duration-200"
              >
                <div className="flex flex-col md:flex-row md:justify-between border-b border-slate-100 pb-4 mb-4 gap-4">
                  {/* Hospital & Doctor Details */}
                  <div>
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-1">
                      Hospital Facility
                    </span>
                    <h3 className="text-xl font-bold text-slate-800">
                      {app.hospital?.name || "Unknown Hospital"}
                    </h3>
                    <p className="text-sm text-slate-500">{app.hospital?.address || "Address N/A"}</p>
                  </div>

                  {/* Booking Status Badge */}
                  <div className="flex items-start md:items-end flex-col">
                    <span className="text-xs text-slate-400 font-medium mb-1">Status</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        app.status === "approved"
                          ? "bg-green-100 text-green-800 border border-green-200"
                          : app.status === "rejected"
                          ? "bg-red-100 text-red-800 border border-red-200"
                          : "bg-yellow-100 text-yellow-800 border border-yellow-200"
                      }`}
                    >
                      {app.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-slate-600">
                  {/* Doctor Info */}
                  <div>
                    <span className="font-semibold text-slate-400 block text-xs uppercase mb-1">
                      Consulting Doctor
                    </span>
                    <p className="font-bold text-slate-800">{app.doctor?.name || "N/A"}</p>
                    <p className="text-blue-600 font-semibold text-xs">{app.doctor?.specialization}</p>
                  </div>

                  {/* Patient Info */}
                  <div>
                    <span className="font-semibold text-slate-400 block text-xs uppercase mb-1">
                      Patient Details
                    </span>
                    <p className="font-bold text-slate-800">{app.patientName}</p>
                    <p className="text-xs">{app.age} years • {app.gender}</p>
                  </div>

                  {/* Date/Time Info */}
                  <div>
                    <span className="font-semibold text-slate-400 block text-xs uppercase mb-1">
                      Date & Time slot
                    </span>
                    <p className="font-bold text-slate-800">📅 {app.date}</p>
                    <p className="text-xs font-semibold text-slate-500">⏰ {app.time}</p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 text-sm">
                  <span className="font-semibold text-slate-400 block text-xs uppercase mb-1">
                    Reported Symptoms / Issues
                  </span>
                  <p className="text-slate-700 italic">"{app.healthIssue}"</p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default AppointmentHistory;
