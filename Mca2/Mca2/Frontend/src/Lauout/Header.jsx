import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import Logo from "../assets/LogoLarge.png";
import { Link, useNavigate } from "react-router-dom";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { IoHomeOutline, IoPersonOutline } from "react-icons/io5";

import "swiper/css";
import {
  FiSearch,
  FiUser,
  FiHeart,
  FiShoppingBag,
  FiMenu,
  FiX,
} from "react-icons/fi";

const detail = [
  "Hospital Appointment Management System",
  "Trusted Healthcare Services",
  "Experienced Medical Officers & Specialists",
  "Quick Approvals & Patient History Logs",
];
const loopData = [...detail, ...detail, ...detail, ...detail];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="w-full">
      {/* Top Banner Swiper */}
      <div className="bg-cyan-900 text-white overflow-hidden">
        <Swiper
          modules={[Autoplay, FreeMode]}
          slidesPerView="auto"
          loop={true}
          freeMode={true}
          speed={1500}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          allowTouchMove={false}
        >
          {loopData.map((text, index) => (
            <SwiperSlide key={index} style={{ width: "auto" }}>
              <div className="px-10 py-1.5 whitespace-nowrap text-sm font-semibold tracking-wider uppercase">
                {text}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="w-full bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl w-full px-5 mx-auto">
          {/* HEADER BAR */}
          <header className="w-full py-4 flex items-center justify-between">
            {/* Left - Mobile Menu Trigger */}
            <div
              className="md:hidden text-2xl cursor-pointer text-slate-700"
              onClick={() => setOpen(true)}
            >
              <FiMenu />
            </div>

            {/* Middle Left - Brand Logo */}
            <div className="flex items-center space-x-2">
              <Link to="/">
                <img
                  src={Logo}
                  alt="MedCare Logo"
                  className="w-32 sm:w-36 md:w-40 lg:w-44"
                  onError={(e) => {
                    // Fallback to text brand if image asset is not present
                    e.target.style.display = "none";
                    const fallbackText = document.getElementById("brand-text-logo");
                    if (fallbackText) fallbackText.style.display = "block";
                  }}
                />
                <span
                  id="brand-text-logo"
                  className="hidden text-2xl font-black text-cyan-800 tracking-tight"
                >
                  MedCare
                </span>
              </Link>
            </div>

            {/* Middle - Dynamic Navigation Links based on User Role */}
            <nav className="hidden md:flex items-center gap-6 text-slate-700 font-semibold">
              {user?.role === "admin" && (
                <>
                  <Link to="/admin" className="hover:text-cyan-800 transition">
                    Admin Panel
                  </Link>
                  <Link to="/about" className="hover:text-cyan-800 transition">
                    About Us
                  </Link>
                </>
              )}

              {user?.role === "hospital" && (
                <>
                  <Link to="/hospital" className="hover:text-cyan-800 transition">
                    Hospital Panel
                  </Link>
                  <Link to="/about" className="hover:text-cyan-800 transition">
                    About Us
                  </Link>
                </>
              )}

              {user?.role === "user" && (
                <>
                  <Link to="/home" className="hover:text-cyan-800 transition">
                    Home
                  </Link>
                  <Link to="/appointment" className="hover:text-cyan-800 transition">
                    Book Appointment
                  </Link>
                  <Link to="/history" className="hover:text-cyan-800 transition">
                    My History
                  </Link>
                  <Link to="/about" className="hover:text-cyan-800 transition">
                    About Us
                  </Link>
                </>
              )}
            </nav>

            {/* Right - Profile dropdown and Icons */}
            <div className="flex items-center gap-4 text-xl">
              {/* Dynamic User Profile Dropdown */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center space-x-2 cursor-pointer focus:outline-none bg-slate-50 border border-slate-200 rounded-full px-3 py-1.5 hover:bg-slate-100 transition"
                  >
                    <FiUser className="text-lg text-slate-700" />
                    <span className="text-sm font-bold text-slate-700 hidden sm:inline-block">
                      {user.name}
                    </span>
                  </button>

                  {profileDropdownOpen && (
                    <div className="absolute right-0 mt-2.5 w-52 bg-white border border-slate-200 rounded-2xl shadow-xl py-2.5 z-50 transform origin-top-right transition duration-200">
                      <div className="px-4 py-2 border-b border-slate-100 mb-2">
                        <span className="text-xs text-slate-400 block font-bold uppercase tracking-wider">
                          Logged In As
                        </span>
                        <span className="text-sm font-extrabold text-slate-800 block truncate">
                          {user.email}
                        </span>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 font-bold transition"
                      >
                        Profile & Settings
                      </Link>
                      <button
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          handleLogout();
                        }}
                        className="w-full text-left block px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 font-bold transition"
                      >
                        Log Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/" className="text-sm font-bold text-cyan-800 hover:underline">
                  Login
                </Link>
              )}
            </div>
          </header>

          {/* MOBILE SIDEBAR OVERLAY */}
          <div
            className={`fixed inset-0 bg-black/40 z-45 transition-opacity ${
              open ? "opacity-100 visible" : "opacity-0 invisible"
            }`}
            onClick={() => setOpen(false)}
          />

          {/* MOBILE SIDEBAR */}
          <div
            className={`fixed top-0 left-0 h-full w-72 bg-slate-50 z-50 transform transition-transform duration-300 ${
              open ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="flex items-center justify-between bg-cyan-900 text-white px-5 py-5 shadow-md">
              <h2 className="font-bold tracking-wider">NAVIGATION</h2>
              <FiX className="text-2xl cursor-pointer" onClick={() => setOpen(false)} />
            </div>

            <nav className="p-5 flex flex-col space-y-4 text-slate-700 font-bold text-lg">
              {user?.role === "admin" && (
                <>
                  <Link to="/admin" onClick={() => setOpen(false)} className="hover:text-cyan-800 transition">
                    Admin Panel
                  </Link>
                  <Link to="/about" onClick={() => setOpen(false)} className="hover:text-cyan-800 transition">
                    About Us
                  </Link>
                </>
              )}

              {user?.role === "hospital" && (
                <>
                  <Link to="/hospital" onClick={() => setOpen(false)} className="hover:text-cyan-800 transition">
                    Hospital Panel
                  </Link>
                  <Link to="/about" onClick={() => setOpen(false)} className="hover:text-cyan-800 transition">
                    About Us
                  </Link>
                </>
              )}

              {user?.role === "user" && (
                <>
                  <Link to="/home" onClick={() => setOpen(false)} className="hover:text-cyan-800 transition">
                    Home
                  </Link>
                  <Link to="/appointment" onClick={() => setOpen(false)} className="hover:text-cyan-800 transition">
                    Book Appointment
                  </Link>
                  <Link to="/history" onClick={() => setOpen(false)} className="hover:text-cyan-800 transition">
                    My History
                  </Link>
                  <Link to="/about" onClick={() => setOpen(false)} className="hover:text-cyan-800 transition">
                    About Us
                  </Link>
                </>
              )}
            </nav>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Header;
