import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const times = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "2:00 PM",
  "4:00 PM",
];

const Appointment = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // Lists
  const [hospitals, setHospitals] = useState([]);
  const [doctors, setDoctors] = useState([]);

  // Form states
  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [healthIssue, setHealthIssue] = useState("");
  const [phone, setPhone] = useState("");
  const [hospitalId, setHospitalId] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [loadingHospitals, setLoadingHospitals] = useState(false);
  const [loadingDoctors, setLoadingDoctors] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);

  // Fetch Hospitals on Mount
  useEffect(() => {
    const fetchHospitals = async () => {
      setLoadingHospitals(true);
      try {
        const response = await fetch("http://localhost:5000/api/user/hospitals", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (response.ok && data.success) {
          setHospitals(data.hospitals);
        }
      } catch (err) {
        console.error("Error fetching hospitals:", err);
      } finally {
        setLoadingHospitals(false);
      }
    };
    if (token) fetchHospitals();
  }, [token]);

  // Fetch Doctors when Hospital is Selected
  useEffect(() => {
    const fetchDoctors = async () => {
      if (!hospitalId) {
        setDoctors([]);
        setDoctorId("");
        return;
      }
      setLoadingDoctors(true);
      try {
        const response = await fetch(`http://localhost:5000/api/user/hospitals/${hospitalId}/doctors`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (response.ok && data.success) {
          setDoctors(data.doctors);
        }
      } catch (err) {
        console.error("Error fetching doctors:", err);
      } finally {
        setLoadingDoctors(false);
      }
    };
    fetchDoctors();
  }, [hospitalId, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!hospitalId || !doctorId || !gender || !time) {
      Swal.fire({
        title: "Missing Information",
        text: "Please fill in all dropdown options.",
        icon: "warning",
        confirmButtonColor: "#0891b2",
      });
      return;
    }

    setBookingLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/user/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          patientName,
          age: Number(age),
          gender,
          healthIssue,
          phone,
          hospitalId,
          doctorId,
          date,
          time,
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        Swal.fire({
          title: "Booked Successfully!",
          text: "Your appointment has been booked. You will be redirected shortly.",
          icon: "success",
          confirmButtonColor: "#0891b2",
        }).then(() => {
          navigate("/home");
        });
      } else {
        Swal.fire({
          title: "Booking Failed",
          text: data.message || "Failed to book appointment",
          icon: "error",
          confirmButtonColor: "#0891b2",
        });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        title: "Error",
        text: "Error booking appointment. Please try again later.",
        icon: "error",
        confirmButtonColor: "#0891b2",
      });
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-200 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <form onSubmit={handleSubmit} className="w-full max-w-2xl bg-gray-100 p-8 rounded-3xl shadow-xl space-y-4">
        
        {/* Heading */}
        <h1 className="text-4xl font-extrabold text-center text-cyan-800 mb-6">
          Book Your Appointment
        </h1>

        {/* Patient Name */}
        <div>
          <label className="block mb-1 text-sm font-semibold text-slate-700">
            Patient Name
          </label>
          <input
            type="text"
            required
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="Enter full name"
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 bg-white outline-none focus:ring-2 focus:ring-cyan-600 transition"
          />
        </div>

        {/* Age & Gender Side-by-Side */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 text-sm font-semibold text-slate-700">
              Age
            </label>
            <input
              type="number"
              required
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="E.g., 25"
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 bg-white outline-none focus:ring-2 focus:ring-cyan-600 transition"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-semibold text-slate-700">
              Gender
            </label>
            <select
              required
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 bg-white outline-none focus:ring-2 focus:ring-cyan-600 transition"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {/* Phone Number */}
        <div>
          <label className="block mb-1 text-sm font-semibold text-slate-700">
            Phone Number
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="E.g., +91 9876543210"
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 bg-white outline-none focus:ring-2 focus:ring-cyan-600 transition"
          />
        </div>

        {/* Hospital Selection */}
        <div>
          <label className="block mb-1 text-sm font-semibold text-slate-700">
            Select Hospital Facility {loadingHospitals && "(Loading...)"}
          </label>
          <select
            required
            value={hospitalId}
            onChange={(e) => setHospitalId(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 bg-white outline-none focus:ring-2 focus:ring-cyan-600 transition"
          >
            <option value="">-- Choose Hospital --</option>
            {hospitals.map((hosp) => (
              <option key={hosp._id} value={hosp._id}>
                {hosp.name} ({hosp.address})
              </option>
            ))}
          </select>
        </div>

        {/* Doctor Selection */}
        <div>
          <label className="block mb-1 text-sm font-semibold text-slate-700">
            Select Consulting Doctor {loadingDoctors && "(Loading...)"}
          </label>
          <select
            required
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            disabled={!hospitalId}
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 bg-white disabled:bg-slate-100 outline-none focus:ring-2 focus:ring-cyan-600 transition"
          >
            <option value="">-- Choose Doctor --</option>
            {doctors.map((doc) => (
              <option key={doc._id} value={doc._id}>
                {doc.name} - {doc.specialization}
              </option>
            ))}
          </select>
        </div>

        {/* Date & Time Slot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 text-sm font-semibold text-slate-700">
              Appointment Date
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 bg-white outline-none focus:ring-2 focus:ring-cyan-600 transition"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-semibold text-slate-700">
              Time Slot
            </label>
            <select
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 bg-white outline-none focus:ring-2 focus:ring-cyan-600 transition"
            >
              <option value="">-- Choose Time --</option>
              {times.map((t, index) => (
                <option key={index} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Health Issue */}
        <div>
          <label className="block mb-1 text-sm font-semibold text-slate-700">
            Health Issue / Reason for Visit
          </label>
          <textarea
            required
            rows="3"
            value={healthIssue}
            onChange={(e) => setHealthIssue(e.target.value)}
            placeholder="Briefly explain the medical concern..."
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 bg-white outline-none focus:ring-2 focus:ring-cyan-600 transition"
          ></textarea>
        </div>

        {/* Buttons */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={bookingLoading}
            className="w-full bg-cyan-800 hover:bg-cyan-900 text-white py-3 rounded-xl text-lg font-semibold shadow-md transition duration-300"
          >
            {bookingLoading ? "Processing Booking..." : "Request Appointment"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Appointment;