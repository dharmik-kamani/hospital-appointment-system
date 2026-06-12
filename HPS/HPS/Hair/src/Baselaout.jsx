import React from "react";
import { Link, Outlet } from "react-router-dom";
import Slidebar from "../src/Slidebar";
const BaseLayout = () => {
  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      {/* <div className="w-64 bg-white shadow-md p-5 space-y-4">

        <h2 className="text-lg font-bold mb-4">Menu</h2>

        <Link to="/dashboard" className="block text-gray-700 hover:text-green-600">
          Dashboard
        </Link>

        <Link to="/AppoimentList" className="block text-gray-700 hover:text-green-600">
          AppointmentList
        </Link>

        <Link to="/new" className="block text-gray-700 hover:text-green-600">
          Patient
        </Link>

        <Link to="/DoctorNurse" className="block text-gray-700 hover:text-green-600">
          Doctor
        </Link>

        <Link to="/cancle" className="block text-gray-700 hover:text-green-600">
          Cancel
        </Link>

      </div> */}

      {/* Page Content */}
      <div className="flex-1 bg-gray-100">
      <Slidebar/>
      </div>

    </div>
  );
};

export default BaseLayout;