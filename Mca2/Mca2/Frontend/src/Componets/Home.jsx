import React from "react";
import HeroBg from "../assets/hero_bgimg.png";
import { Link, Outlet } from "react-router-dom";
import Appointment from "./Appointment";
const Home = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return (
    <div className="relative bg-gray-100 flex items-center justify-center py-48">
      
      <div className="relative z-10 bg-white/70 shadow-2xl rounded-3xl p-10 max-w-2xl w-full text-center">
        
        {/* Heading */}
        <h1 className="text-5xl font-bold text-blue-700 mb-6">
          MedCare Hospital
        </h1>

        {/* Description */}
        <p className="text-xl text-gray-600 leading-relaxed mb-8">
           Hello, {user?.name }
          <tr/> Welcome to the MedCare Healthcare System. 
          We provide trusted medical services, experienced doctors,
          emergency support, and modern healthcare solutions for patients.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          
          <Link to ="/Appointment" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold px-8 py-3 rounded-xl transition duration-300">
            Book Appointment
          </Link>

          <button className="w-full sm:w-auto border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white text-lg font-semibold px-8 py-3 rounded-xl transition duration-300">
            Learn More
          </button>

        </div>

      </div>
      <img src={HeroBg} alt=""  className="absolute inset-0 w-full h-full object-cover"/>
    </div>
  );
};

export default Home;