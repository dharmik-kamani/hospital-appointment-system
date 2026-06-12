import React, { useState, useEffect } from "react";

const AdminDashboard = () => {
  const token = localStorage.getItem("token");
  const [activeTab, setActiveTab] = useState("hospitals");

  // State lists
  const [hospitals, setHospitals] = useState([]);
  const [users, setUsers] = useState([]);
  const [doctors, setDoctors] = useState([]);

  // Add Hospital Form State
  const [hospName, setHospName] = useState("");
  const [hospEmail, setHospEmail] = useState("");
  const [hospPassword, setHospPassword] = useState("");
  const [hospContact, setHospContact] = useState("");
  const [hospAddress, setHospAddress] = useState("");
  const [formLoading, setFormLoading] = useState(false);

  // Client Search filter states
  const [searchHospital, setSearchHospital] = useState("");
  const [searchUser, setSearchUser] = useState("");
  const [searchDoctor, setSearchDoctor] = useState("");

  const fetchData = async () => {
    try {
      const headers = { Authorization: `Bearer ${token}` };
      
      // Fetch Hospitals
      const hRes = await fetch("http://localhost:5000/api/admin/hospitals", { headers });
      const hData = await hRes.json();
      if (hRes.ok && hData.success) setHospitals(hData.hospitals);

      // Fetch Users
      const uRes = await fetch("http://localhost:5000/api/admin/users", { headers });
      const uData = await uRes.json();
      if (uRes.ok && uData.success) setUsers(uData.users);

      // Fetch Doctors
      const dRes = await fetch("http://localhost:5000/api/admin/doctors", { headers });
      const dData = await dRes.json();
      if (dRes.ok && dData.success) setDoctors(dData.doctors);
    } catch (err) {
      console.error("Error fetching admin data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token, activeTab]);

  // Handle Add Hospital Submit
  const handleAddHospital = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/admin/hospitals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: hospName,
          email: hospEmail,
          password: hospPassword,
          contactNo: hospContact,
          address: hospAddress,
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        alert("Hospital created successfully! Credentials emailed/logged.");
        // Clear fields
        setHospName("");
        setHospEmail("");
        setHospPassword("");
        setHospContact("");
        setHospAddress("");
        // Reload list
        fetchData();
      } else {
        alert(data.message || "Failed to add hospital");
      }
    } catch (err) {
      console.error(err);
      alert("Error adding hospital");
    } finally {
      setFormLoading(false);
    }
  };

  // Group Doctors by Hospital
  const getGroupedDoctors = () => {
    return doctors.reduce((acc, doc) => {
      const hospName = doc.hospital?.name || "Unassigned Hospital";
      if (!acc[hospName]) {
        acc[hospName] = [];
      }
      acc[hospName].push(doc);
      return acc;
    }, {});
  };

  const groupedDocs = getGroupedDoctors();

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">Admin Dashboard</h1>
          <p className="mt-2 text-slate-600">Manage hospitals, view users, and check doctor associations.</p>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-slate-200 mb-8 space-x-4">
          <button
            onClick={() => setActiveTab("hospitals")}
            className={`py-3 px-6 font-semibold text-lg border-b-2 transition duration-200 ${
              activeTab === "hospitals"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            Hospitals Manager
          </button>
          <button
            onClick={() => setActiveTab("users")}
            className={`py-3 px-6 font-semibold text-lg border-b-2 transition duration-200 ${
              activeTab === "users"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            Registered Users ({users.length})
          </button>
          <button
            onClick={() => setActiveTab("doctors")}
            className={`py-3 px-6 font-semibold text-lg border-b-2 transition duration-200 ${
              activeTab === "doctors"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            Doctors List (Hospital-Wise)
          </button>
        </div>

        {/* Hospitals Tab */}
        {activeTab === "hospitals" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Add Hospital Form */}
            <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-md border border-slate-200">
              <h2 className="text-xl font-bold text-slate-800 mb-6 pb-2 border-b border-slate-100">
                Register New Hospital
              </h2>
              
              <form onSubmit={handleAddHospital} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Hospital Name</label>
                  <input
                    type="text"
                    required
                    value={hospName}
                    onChange={(e) => setHospName(e.target.value)}
                    placeholder="E.g., City General Hospital"
                    className="w-full border border-slate-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={hospEmail}
                    onChange={(e) => setHospEmail(e.target.value)}
                    placeholder="hospital@example.com"
                    className="w-full border border-slate-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Temporary Password</label>
                  <input
                    type="password"
                    required
                    value={hospPassword}
                    onChange={(e) => setHospPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full border border-slate-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Contact Number</label>
                  <input
                    type="text"
                    required
                    value={hospContact}
                    onChange={(e) => setHospContact(e.target.value)}
                    placeholder="E.g., +91 9876543210"
                    className="w-full border border-slate-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Detailed Address</label>
                  <textarea
                    required
                    value={hospAddress}
                    onChange={(e) => setHospAddress(e.target.value)}
                    placeholder="Enter full address"
                    rows="3"
                    className="w-full border border-slate-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-semibold transition duration-300"
                >
                  {formLoading ? "Registering..." : "Add Hospital"}
                </button>
              </form>
            </div>

            {/* Hospitals List */}
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-md border border-slate-200 flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-800">Registered Hospitals</h2>
                <input
                  type="text"
                  placeholder="Search hospitals..."
                  value={searchHospital}
                  onChange={(e) => setSearchHospital(e.target.value)}
                  className="border border-slate-300 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="overflow-x-auto flex-grow">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Hospital Info</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Address</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-100">
                    {hospitals
                      .filter((h) => h.name.toLowerCase().includes(searchHospital.toLowerCase()))
                      .map((hospital) => (
                        <tr key={hospital._id}>
                          <td className="px-6 py-4">
                            <div className="text-sm font-semibold text-slate-800">{hospital.name}</div>
                            <div className="text-sm text-slate-500">{hospital.email}</div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">{hospital.contactNo}</td>
                          <td className="px-6 py-4 text-sm text-slate-500 max-w-[200px] truncate">{hospital.address}</td>
                        </tr>
                      ))}
                    {hospitals.length === 0 && (
                      <tr>
                        <td colSpan="3" className="px-6 py-4 text-center text-slate-400">No hospitals found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-800">Registered Users (Patients)</h2>
              <input
                type="text"
                placeholder="Search users..."
                value={searchUser}
                onChange={(e) => setSearchUser(e.target.value)}
                className="border border-slate-300 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Patient Name</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Email Address</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact Number</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Joined Date</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                  {users
                    .filter((u) => u.name.toLowerCase().includes(searchUser.toLowerCase()) || u.email.toLowerCase().includes(searchUser.toLowerCase()))
                    .map((user) => (
                      <tr key={user._id}>
                        <td className="px-6 py-4 text-sm font-semibold text-slate-800">{user.name}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{user.email}</td>
                        <td className="px-6 py-4 text-sm text-slate-500">{user.contactNo || "N/A"}</td>
                        <td className="px-6 py-4 text-sm text-slate-500">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan="4" className="px-6 py-4 text-center text-slate-400">No users found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Doctors Tab */}
        {activeTab === "doctors" && (
          <div className="space-y-8">
            <div className="bg-white p-4 rounded-xl border border-slate-200 flex justify-between items-center">
              <span className="text-slate-600 font-medium">Grouped list showing all doctors registered under each hospital.</span>
              <input
                type="text"
                placeholder="Search doctors..."
                value={searchDoctor}
                onChange={(e) => setSearchDoctor(e.target.value)}
                className="border border-slate-300 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {Object.keys(groupedDocs).map((hospName) => {
              const filteredDocs = groupedDocs[hospName].filter((d) =>
                d.name.toLowerCase().includes(searchDoctor.toLowerCase())
              );
              if (filteredDocs.length === 0) return null;

              return (
                <div key={hospName} className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
                  <div className="bg-blue-600 px-6 py-4">
                    <h3 className="text-lg font-bold text-white uppercase tracking-wider">{hospName}</h3>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredDocs.map((doc) => (
                        <div key={doc._id} className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col justify-between">
                          <div>
                            <h4 className="text-base font-bold text-slate-800">{doc.name}</h4>
                            <p className="text-sm font-semibold text-blue-600">{doc.specialization}</p>
                          </div>
                          <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-500">
                            📞 {doc.contactNo || "No contact info"}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            {doctors.length === 0 && (
              <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 text-center text-slate-400">
                No doctors registered in the system yet.
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;
