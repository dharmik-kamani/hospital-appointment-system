import React, { useState } from "react";
import { Link, Outlet } from "react-router-dom";

const sidebarMenu = [
  { id: 1, name: "Dashboard", icon: "📊", path: "/dashboard" },
  { id: 2, name: "Appointment", icon: "🚚", path: "/AppoimentList" },
  { id: 3, name: "Patient", icon: "🏪", path: "/Patient" },
  { id: 4, name: "Doctor", icon: "👗", path: "/DoctorNurse" },
  { id: 5, name: "Cancel", icon: "📦", path: "/Cancle" },
  // { id: 6, name: "Inventory", icon: "🗂️", path: "/inventory" },
  // { id: 7, name: "Payout", icon: "💰", path: "/payout" },
];

const Sidebar = () => {
  const [active, setActive] = useState(1);

  return (
    <div className="flex w-full">
      
      {/* Sidebar */}
      <div className="fixed w-64 bg-gray-100 p-6 min-h-screen shadow-lg">
        <h1 className="text-2xl font-bold mb-8 text-center">
          EverLuvd.
        </h1>

        <div className="flex flex-col gap-3">
          {sidebarMenu.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              onClick={() => setActive(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-full transition-all duration-300
              ${
                active === item.id
                  ? "bg-teal-300 font-semibold text-black"
                  : "text-gray-600 hover:bg-gray-200"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl w-full bg-gray-50 min-h-screen ml-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default Sidebar;