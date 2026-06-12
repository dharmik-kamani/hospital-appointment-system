import React from "react";
import aboutImg from "../assets/about_img.png";
import { FaUser, FaHospital, FaUserShield, FaCalendarCheck, FaHistory, FaStethoscope } from "react-icons/fa";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-900 py-16 px-4 sm:px-8 lg:px-12 flex flex-col items-center justify-center">

      {/* Hero Section */}
      <div className="max-w-7xl w-full bg-white/5 backdrop-blur-md border border-white/10 rounded-[30px] p-8 md:p-14 flex flex-col lg:flex-row items-center gap-12 lg:gap-16 shadow-2xl mb-12">

        {/* Left Content */}
        <div className="flex-1 text-white">
          <span className="text-cyan-400 font-extrabold tracking-widest text-sm uppercase block mb-3">
            About Our System
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 tracking-tight leading-none bg-gradient-to-r from-white via-cyan-100 to-cyan-400 bg-clip-text text-transparent">
            MedCare Hospital System
          </h1>

          <p className="text-lg sm:text-xl leading-relaxed text-slate-300 mb-6">
            MedCare is a state-of-the-art <strong>Hospital Appointment Management System</strong> designed to simplify healthcare logistics for patients, doctors, and administrators. By eliminating manual booking friction, we bridge the gap between patients and medical facilities, ensuring seamless consult scheduling and fast response times.
          </p>

          <p className="text-base sm:text-lg leading-relaxed text-slate-400">
            Our platform provides role-based workspaces tailored to distinct needs: patients can find trusted doctors and book appointments; hospitals can coordinate schedules and approve visits; and system administrators retain full oversight of hospitals, doctors, and users.
          </p>
        </div>

        {/* Right Image */}
        <div className="flex-1 w-full flex justify-center relative group">
          <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-[30px] blur-xl opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
          <img
            src={aboutImg}
            alt="About MedCare"
            className="relative w-full max-w-[600px] h-[340px] object-cover rounded-[25px] border border-white/10 shadow-2xl transition duration-500 transform hover:scale-[1.02]"
          />
        </div>
      </div>

      {/* Role Workspaces Section */}
      <div className="max-w-7xl w-full text-center mb-10">
        <h2 className="text-3xl font-extrabold text-white mb-2">Role-Based Workspaces</h2>
        <p className="text-slate-400 max-w-2xl mx-auto mb-10">Designed with dedicated portals for everyone in the healthcare cycle to ensure security and efficiency.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Patient Card */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-cyan-500/50 rounded-2xl p-8 text-left transition duration-300 hover:-translate-y-2 group">
            <div className="w-14 h-14 bg-cyan-900/40 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cyan-500 transition duration-300">
              <FaUser className="text-2xl text-cyan-400 group-hover:text-white transition duration-300" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Patient Portal</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Register securely, browse available hospitals, choose specialized doctors, pick a preferred date & time slot, and check your complete appointment logs.
            </p>
            <ul className="text-xs text-slate-500 space-y-2 font-medium">
              <li className="flex items-center gap-2"><FaCalendarCheck className="text-cyan-500 text-xs" /> Instant Online Booking</li>
              <li className="flex items-center gap-2"><FaHistory className="text-cyan-500 text-xs" /> View Booking History</li>
            </ul>
          </div>

          {/* Hospital Card */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-blue-500/50 rounded-2xl p-8 text-left transition duration-300 hover:-translate-y-2 group">
            <div className="w-14 h-14 bg-blue-900/40 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500 transition duration-300">
              <FaHospital className="text-2xl text-blue-400 group-hover:text-white transition duration-300" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Hospital workspace</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Add and delete doctors affiliated with your branch, define consult specializations, and manage incoming appointment requests through real-time approvals.
            </p>
            <ul className="text-xs text-slate-500 space-y-2 font-medium">
              <li className="flex items-center gap-2"><FaStethoscope className="text-blue-500 text-xs" /> Manage Medical Staff</li>
              <li className="flex items-center gap-2"><FaCalendarCheck className="text-blue-500 text-xs" /> Approve/Reject Requests</li>
            </ul>
          </div>

          {/* Admin Card */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-purple-500/50 rounded-2xl p-8 text-left transition duration-300 hover:-translate-y-2 group">
            <div className="w-14 h-14 bg-purple-900/40 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-500 transition duration-300">
              <FaUserShield className="text-2xl text-purple-400 group-hover:text-white transition duration-300" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Admin Dashboard</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Create and configure new partner hospital entries with precise location details, and supervise the complete user, doctor, and facility databases.
            </p>
            <ul className="text-xs text-slate-500 space-y-2 font-medium">
              <li className="flex items-center gap-2"><FaHospital className="text-purple-500 text-xs" /> Register Partner Facilities</li>
              <li className="flex items-center gap-2"><FaUserShield className="text-purple-500 text-xs" /> System-wide Database Access</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
};

export default About;