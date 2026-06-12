import React from "react";
import { FaPlus } from "react-icons/fa";
import { FiMoreHorizontal } from "react-icons/fi";
import { Link } from "react-router-dom";

const DoctorNurse = () => {
  const doctors = [
    {
      id: 1,
      name: "Victoria Lynch",
      role: "Doctor",
      degree: "FCPS",
      department: "Gastroenterology",
      joinDate: "24 Jun 2015",
      contact: "+88 01713-123656",
      email: "info@softnio.com",
      image:
        "https://randomuser.me/api/portraits/women/44.jpg",
    },

    {
      id: 2,
      name: "Abu Bin Ishtiyak",
      role: "Doctor",
      degree: "MBBS, FCPS",
      department: "Medicine",
      joinDate: "24 Jun 2015",
      contact: "+88 01713-123656",
      email: "info@softnio.com",
      initials: "AB",
    },

    {
      id: 3,
      name: "Ashley Lawson",
      role: "Doctor",
      degree: "MBBS, FCPS, Surgon",
      department: "Orthopaedics",
      joinDate: "24 Jun 2015",
      contact: "+88 01713-123656",
      email: "info@softnio.com",
      image:
        "https://randomuser.me/api/portraits/men/32.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f7fb] p-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
        <h1 className="text-5xl font-semibold text-[#1d3557]">
          Doctor/Nurse
        </h1>

        <button className="bg-[#06b48b] hover:bg-[#059a76] text-white px-8 py-4 rounded-md flex items-center gap-3 text-lg font-semibold shadow-sm transition">
          <FaPlus />
          <Link to="/AddDoctor"> Add Doctor / Nurse </Link>
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {doctors.map((doctor) => (
          <div
            key={doctor.id}
            className="bg-white border border-gray-200 rounded-3xl p-8 relative hover:shadow-lg transition"
          >
            {/* Menu Icon */}
            <button className="absolute top-6 right-6 text-2xl text-[#506690]">
              <FiMoreHorizontal />
            </button>

            {/* Profile */}
            <div className="flex flex-col items-center text-center">
              {/* Image or Initial */}
              {doctor.image ? (
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-28 h-28 rounded-full object-cover border border-gray-200"
                />
              ) : (
                <div className="w-28 h-28 rounded-full bg-[#06b48b] flex items-center justify-center text-white text-5xl font-light">
                  {doctor.initials}
                </div>
              )}

              {/* Name */}
              <h2 className="text-4xl font-semibold text-[#1d3557] mt-6">
                {doctor.name}
              </h2>

              {/* Badge */}
              <span className="mt-4 bg-[#06b48b] text-white px-5 py-1 rounded-full text-sm font-semibold">
                {doctor.role}
              </span>

              {/* Degree */}
              <p className="text-[#7d8fb3] text-xl mt-6">
                {doctor.degree}
              </p>
            </div>

            {/* Info */}
            <div className="mt-10 space-y-5">
              <div className="flex justify-between gap-4">
                <span className="text-[#7d8fb3] text-xl">
                  Department
                </span>

                <span className="text-[#1d3557] text-xl font-medium text-right">
                  {doctor.department}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-[#7d8fb3] text-xl">
                  Join Date
                </span>

                <span className="text-[#1d3557] text-xl font-medium">
                  {doctor.joinDate}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-[#7d8fb3] text-xl">
                  Contact
                </span>

                <span className="text-[#1d3557] text-xl font-medium">
                  {doctor.contact}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-[#7d8fb3] text-xl">
                  Email
                </span>

                <span className="text-[#1d3557] text-xl font-medium text-right">
                  {doctor.email}
                </span>
              </div>
            </div>

            {/* Button */}
            <button className="w-full mt-10 bg-[#e5f5f1] hover:bg-[#d6eee7] text-[#06b48b] font-semibold py-4 rounded-lg text-xl transition">
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorNurse;