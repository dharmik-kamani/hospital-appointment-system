import React, { useState, useEffect } from "react";

const HospitalDashboard = () => {
  const token = localStorage.getItem("token");
  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

  const [activeTab, setActiveTab] = useState("appointments");

  // State lists
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  // Doctor Form State
  const [docName, setDocName] = useState("");
  const [docSpecialty, setDocSpecialty] = useState("");
  const [docContact, setDocContact] = useState("");
  const [docLoading, setDocLoading] = useState(false);

  // Appointment Filters
  const [filterDate, setFilterDate] = useState("");
  const [filterSearch, setFilterSearch] = useState("");

  // Checkbox Selection for Printing
  const [selectedIds, setSelectedIds] = useState([]);

  const fetchDoctors = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/hospital/doctors", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setDoctors(data.doctors);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAppointments = async () => {
    try {
      let url = "http://localhost:5000/api/hospital/appointments?";
      if (filterDate) url += `date=${filterDate}&`;
      if (filterSearch) url += `search=${filterSearch}&`;

      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setAppointments(data.appointments);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, [token, activeTab]);

  useEffect(() => {
    fetchAppointments();
  }, [token, filterDate, filterSearch, activeTab]);

  // Handle Add Doctor
  const handleAddDoctor = async (e) => {
    e.preventDefault();
    setDocLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/hospital/doctors", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: docName,
          specialization: docSpecialty,
          contactNo: docContact,
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        alert("Doctor added successfully!");
        setDocName("");
        setDocSpecialty("");
        setDocContact("");
        fetchDoctors();
      } else {
        alert(data.message || "Failed to add doctor");
      }
    } catch (err) {
      console.error(err);
      alert("Error adding doctor");
    } finally {
      setDocLoading(false);
    }
  };

  // Handle Delete Doctor
  const handleDeleteDoctor = async (docId) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) return;
    try {
      const response = await fetch(`http://localhost:5000/api/hospital/doctors/${docId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (response.ok && data.success) {
        alert("Doctor deleted successfully!");
        fetchDoctors();
      } else {
        alert(data.message || "Failed to delete doctor");
      }
    } catch (err) {
      console.error(err);
      alert("Error deleting doctor");
    }
  };

  // Handle Approve Appointment
  const handleApproveAppointment = async (appId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/hospital/appointments/${appId}/approve`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (response.ok && data.success) {
        alert("Appointment approved! SMS alert sent to user.");
        fetchAppointments();
      } else {
        alert(data.message || "Failed to approve appointment");
      }
    } catch (err) {
      console.error(err);
      alert("Error approving appointment");
    }
  };

  // Handle Reject Appointment
  const handleRejectAppointment = async (appId) => {
    if (!window.confirm("Are you sure you want to reject this appointment?")) return;
    try {
      const response = await fetch(`http://localhost:5000/api/hospital/appointments/${appId}/reject`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (response.ok && data.success) {
        alert("Appointment rejected! SMS alert sent to user.");
        fetchAppointments();
      } else {
        alert(data.message || "Failed to reject appointment");
      }
    } catch (err) {
      console.error(err);
      alert("Error rejecting appointment");
    }
  };

  // Checkbox functions
  const handleSelectRow = (appId) => {
    if (selectedIds.includes(appId)) {
      setSelectedIds(selectedIds.filter((id) => id !== appId));
    } else {
      setSelectedIds([...selectedIds, appId]);
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(appointments.map((app) => app._id));
    } else {
      setSelectedIds([]);
    }
  };

  // Handle Print Action
  const handlePrint = () => {
    const selectedList = appointments.filter((app) => selectedIds.includes(app._id));
    if (selectedList.length === 0) {
      alert("Please select at least one appointment to print!");
      return;
    }

    const printWindow = window.open("", "_blank");
    const hospitalName = storedUser.name || "Hospital Partner";

    const htmlContent = `
      <html>
        <head>
          <title>Appointment Sheet - ${hospitalName}</title>
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; color: #334155; }
            .header-container { display: flex; align-items: center; justify-content: space-between; border-bottom: 3px solid #0284c7; padding-bottom: 15px; margin-bottom: 30px; }
            h1 { color: #0f172a; margin: 0; font-size: 26px; }
            .sub { color: #0284c7; font-weight: 600; margin: 5px 0 0 0; }
            .meta { text-align: right; font-size: 14px; color: #64748b; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #cbd5e1; padding: 12px; text-align: left; font-size: 13px; }
            th { background-color: #f1f5f9; color: #1e293b; font-weight: bold; }
            tr:nth-child(even) { background-color: #f8fafc; }
            .badge { display: inline-block; padding: 4px 8px; border-radius: 9999px; font-size: 11px; font-weight: 700; text-transform: uppercase; }
            .badge-approved { background-color: #dcfce7; color: #15803d; }
            .badge-rejected { background-color: #fee2e2; color: #b91c1c; }
            .badge-pending { background-color: #fef9c3; color: #a16207; }
            .footer { margin-top: 80px; display: flex; justify-content: space-between; }
            .sig-box { border-top: 1.5px solid #475569; width: 220px; text-align: center; padding-top: 8px; font-size: 13px; color: #475569; font-weight: 500; }
            @media print {
              body { padding: 20px; }
              button { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="header-container">
            <div>
              <h1>${hospitalName}</h1>
              <p class="sub">Official Appointment Manifest</p>
            </div>
            <div class="meta">
              <strong>Print Date:</strong> ${new Date().toLocaleDateString()}<br/>
              <strong>Selected Records:</strong> ${selectedList.length}
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Age/Gender</th>
                <th>Phone Number</th>
                <th>Assigned Doctor</th>
                <th>Date & Time</th>
                <th>Health Issue</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${selectedList
                .map(
                  (app) => `
                <tr>
                  <td><b>${app.patientName}</b></td>
                  <td>${app.age} yrs / ${app.gender}</td>
                  <td>${app.phone}</td>
                  <td><b>${app.doctor?.name || "N/A"}</b><br/><span style="color:#64748b;font-size:11px;">${app.doctor?.specialization || ""}</span></td>
                  <td>${app.date}<br/>${app.time}</td>
                  <td>${app.healthIssue}</td>
                  <td>
                    <span class="badge ${
                      app.status === "approved"
                        ? "badge-approved"
                        : app.status === "rejected"
                        ? "badge-rejected"
                        : "badge-pending"
                    }">
                      ${app.status}
                    </span>
                  </td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
          <div class="footer">
            <div class="sig-box">Hospital Administrator Signature</div>
            <div class="sig-box">Authorized Medical Officer</div>
          </div>
          <script>
            window.onload = function() {
              window.print();
              window.onafterprint = function() { window.close(); };
            }
          </script>
        </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Summary */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">{storedUser.name}</h1>
            <p className="text-slate-500 mt-1">Hospital Dashboard Panel • {storedUser.email}</p>
          </div>
          <div className="bg-blue-50 px-4 py-2.5 rounded-xl border border-blue-100 text-right">
            <span className="text-xs font-semibold text-blue-600 block uppercase">Total Scheduled Appointments</span>
            <span className="text-2xl font-bold text-blue-800">{appointments.length}</span>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-slate-200 mb-8 space-x-4">
          <button
            onClick={() => setActiveTab("appointments")}
            className={`py-3 px-6 font-semibold text-lg border-b-2 transition duration-200 ${
              activeTab === "appointments"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            Review Appointments ({appointments.length})
          </button>
          <button
            onClick={() => setActiveTab("doctors")}
            className={`py-3 px-6 font-semibold text-lg border-b-2 transition duration-200 ${
              activeTab === "doctors"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            Manage Doctors ({doctors.length})
          </button>
        </div>

        {/* Tab: Appointments */}
        {activeTab === "appointments" && (
          <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
            {/* Filter controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
              <div className="flex flex-col sm:flex-row gap-3 flex-grow max-w-2xl">
                <div className="w-full sm:w-1/3">
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Filter by Date</label>
                  <input
                    type="date"
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="w-full sm:w-2/3">
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Search Patients/Doctors</label>
                  <input
                    type="text"
                    placeholder="Search by name, phone, issues..."
                    value={filterSearch}
                    onChange={(e) => setFilterSearch(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex items-end space-x-2">
                <button
                  onClick={() => {
                    setFilterDate("");
                    setFilterSearch("");
                  }}
                  className="px-4 py-2 border border-slate-300 rounded-xl text-sm font-semibold text-slate-600 bg-white hover:bg-slate-50 transition"
                >
                  Reset Filters
                </button>
                <button
                  onClick={handlePrint}
                  className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl text-sm font-bold shadow-md transition"
                >
                  Print Selected ({selectedIds.length})
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left w-12">
                      <input
                        type="checkbox"
                        onChange={handleSelectAll}
                        checked={appointments.length > 0 && selectedIds.length === appointments.length}
                        className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4 border-slate-300"
                      />
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Patient Details</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Assigned Doctor</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Schedule</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Reason</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                  {appointments.map((app) => (
                    <tr key={app._id} className="hover:bg-slate-50 transition">
                      <td className="px-4 py-4">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(app._id)}
                          onChange={() => handleSelectRow(app._id)}
                          className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4 border-slate-300"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-semibold text-slate-800">{app.patientName}</div>
                        <div className="text-xs text-slate-500">{app.age} yrs / {app.gender}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{app.phone}</td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-semibold text-slate-800">{app.doctor?.name || "N/A"}</div>
                        <div className="text-xs text-blue-600 font-semibold">{app.doctor?.specialization}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-slate-800">{app.date}</div>
                        <div className="text-xs text-slate-500 font-semibold">{app.time}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500 max-w-[150px] truncate" title={app.healthIssue}>
                        {app.healthIssue}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2.5 py-1 text-xs font-bold rounded-full uppercase ${
                            app.status === "approved"
                              ? "bg-green-100 text-green-800"
                              : app.status === "rejected"
                              ? "bg-red-100 text-red-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {app.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {app.status === "pending" ? (
                          <div className="flex justify-center gap-2">
                            <button
                              onClick={() => handleApproveAppointment(app._id)}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold transition shadow-sm"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleRejectAppointment(app._id)}
                              className="bg-red-600 hover:bg-red-700 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold transition shadow-sm"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className={`text-xs font-bold uppercase ${
                            app.status === "approved" ? "text-green-600" : "text-red-600"
                          }`}>{app.status === "approved" ? "Approved" : "Rejected"}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {appointments.length === 0 && (
                    <tr>
                      <td colSpan="8" className="px-6 py-8 text-center text-slate-400">
                        No appointments found matching the filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: Doctors */}
        {activeTab === "doctors" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Add Doctor Form */}
            <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-md border border-slate-200">
              <h2 className="text-xl font-bold text-slate-800 mb-6 pb-2 border-b border-slate-100">
                Register New Doctor
              </h2>
              
              <form onSubmit={handleAddDoctor} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Doctor Name</label>
                  <input
                    type="text"
                    required
                    value={docName}
                    onChange={(e) => setDocName(e.target.value)}
                    placeholder="E.g., Dr. Jane Doe"
                    className="w-full border border-slate-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Specialization</label>
                  <input
                    type="text"
                    required
                    value={docSpecialty}
                    onChange={(e) => setDocSpecialty(e.target.value)}
                    placeholder="E.g., Cardiologist, Pediatrician"
                    className="w-full border border-slate-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Contact Number</label>
                  <input
                    type="text"
                    value={docContact}
                    onChange={(e) => setDocContact(e.target.value)}
                    placeholder="E.g., +91 9898989898"
                    className="w-full border border-slate-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={docLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-semibold transition duration-300"
                >
                  {docLoading ? "Adding..." : "Add Doctor"}
                </button>
              </form>
            </div>

            {/* Doctors List */}
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-md border border-slate-200">
              <h2 className="text-xl font-bold text-slate-800 mb-6">Current Medical Staff</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {doctors.map((doc) => (
                  <div key={doc._id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-800">{doc.name}</h4>
                      <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{doc.specialization}</p>
                      <p className="text-xs text-slate-500 mt-1">📞 {doc.contactNo || "N/A"}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteDoctor(doc._id)}
                      className="text-xs font-bold text-red-500 hover:text-red-700 border border-red-200 hover:border-red-500 bg-white rounded-lg px-2.5 py-1.5 transition"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                {doctors.length === 0 && (
                  <div className="col-span-2 py-8 text-center text-slate-400">
                    No doctors registered for this hospital. Add one on the left.
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default HospitalDashboard;
