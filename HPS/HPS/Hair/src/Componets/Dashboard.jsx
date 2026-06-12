import React from "react";
import {
  FaShoppingBag,
  FaUsers,
  FaBoxOpen,
  FaLayerGroup,
  FaUserMd,
  FaClipboardList,
} from "react-icons/fa";

import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

// Register ChartJS
ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  // Top Cards
  const cards = [
    {
      title: "Hospital List",
      value: "7,265",
      change: "+11.01%",
      bg: "bg-green-100",
      icon: <FaClipboardList />,
      color: "text-green-600",
    },
    {
      title: "Patient",
      value: "3,671",
      change: "-0.03%",
      bg: "bg-blue-100",
      icon: <FaUsers />,
      color: "text-blue-600",
    },
    {
      title: "Doctor",
      value: "156",
      change: "+15.03%",
      bg: "bg-purple-100",
      icon: <FaUserMd />,
      color: "text-purple-600",
    },
  ];

  // Store Statistics
  const stats = [
    {
      title: "Orders",
      value: "1,795",
      icon: <FaShoppingBag />,
      bg: "bg-green-100",
      color: "text-green-500",
    },
    {
      title: "Customers",
      value: "2,327",
      icon: <FaUsers />,
      bg: "bg-cyan-100",
      color: "text-cyan-500",
    },
    {
      title: "Products",
      value: "674",
      icon: <FaBoxOpen />,
      bg: "bg-pink-100",
      color: "text-pink-500",
    },
    {
      title: "Categories",
      value: "68",
      icon: <FaLayerGroup />,
      bg: "bg-purple-100",
      color: "text-purple-500",
    },
  ];

  // Activities
  const activities = [
    "Seller Sara submitted #DRK24",
    "New user registered",
    "New doctor added",
    "Appointment completed",
    "Order #ORD948 delivered",
  ];

  // Tickets
  const tickets = [
    "Received the wrong dress",
    "Payout delayed",
    "Damaged item received",
    "Unable to fix new product",
    "Order stuck in shipping",
  ];

  // Progress Data
  const progress = [
    { name: "New", height: "40%" },
    { name: "Verifying", height: "70%" },
    { name: "Verified", height: "55%" },
    { name: "Listed", height: "80%" },
    { name: "Sold", height: "35%" },
  ];

  // Store Traffic
  const stores = [
    { name: "Sarah Shop", percent: "52%" },
    { name: "DressLora", percent: "22%" },
    { name: "Silk & Thread", percent: "13%" },
    { name: "Vesoura", percent: "12%" },
  ];

  // Doughnut Chart Data
  const chartData = {
    labels: ["Completed", "Cancelled", "Processing"],
    datasets: [
      {
        data: [75, 10, 15],
        backgroundColor: ["#10B981", "#EF4444", "#8B5CF6"],
        hoverBackgroundColor: ["#059669", "#DC2626", "#7C3AED"],
        borderWidth: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%",
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4 p-5">
        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard Overview
        </h1>

        <div className="flex items-center gap-3">
          <button className="bg-white border border-gray-300 px-4 py-2 rounded-lg shadow-sm hover:bg-gray-50">
            Filters
          </button>

          <span className="text-gray-500 text-sm">Today</span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 p-5">
        {/* LEFT SECTION */}
        <div className="col-span-12 space-y-6">
          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cards.map((card, i) => (
              <div
                key={i}
                className={`${card.bg} rounded-2xl p-5 shadow-sm`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">
                      {card.title}
                    </p>

                    <h2 className="text-3xl font-bold mt-2 text-gray-800">
                      {card.value}
                    </h2>

                    <p className="text-xs text-gray-500 mt-2">
                      {card.change}
                    </p>
                  </div>

                  <div
                    className={`bg-white p-4 rounded-xl text-3xl shadow-sm ${card.color}`}
                  >
                    {card.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Fake Chart */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div className="flex gap-6">
                <button className="font-semibold text-gray-800 border-b-2 border-teal-500 pb-1">
                  Total Revenue
                </button>

                <button className="text-gray-400">
                  Total Orders
                </button>
              </div>

              <span className="text-gray-400 text-sm">
                Monthly
              </span>
            </div>

            <div className="h-64 rounded-xl bg-gradient-to-t from-gray-200 to-gray-100 flex items-center justify-center text-gray-400 text-lg">
              Chart Area
            </div>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Submission Progress */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-semibold text-lg mb-6">
                Submission Progress
              </h2>

              <div className="flex items-end justify-between h-56">
                {progress.map((item, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center gap-2"
                  >
                    <div
                      className="w-10 bg-teal-400 rounded-t-lg"
                      style={{ height: item.height }}
                    ></div>

                    <p className="text-xs text-gray-500">
                      {item.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Traffic by Store */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-semibold text-lg mb-6">
                Traffic by Store
              </h2>

              <div className="space-y-5">
                {stores.map((store, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-2">
                      <span>{store.name}</span>
                      <span>{store.percent}</span>
                    </div>

                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-3 bg-teal-400 rounded-full"
                        style={{ width: store.percent }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Statistics Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Order Statistics */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                Order Statistics
              </h2>

              <div className="relative h-[300px] flex justify-center items-center">
                <Doughnut
                  data={chartData}
                  options={chartOptions}
                />
              </div>

              {/* Legends */}
              <div className="flex justify-center gap-6 mt-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-green-500"></span>
                  <p className="text-gray-600 text-sm">
                    Completed
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-red-500"></span>
                  <p className="text-gray-600 text-sm">
                    Cancelled
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-purple-500"></span>
                  <p className="text-gray-600 text-sm">
                    Processing
                  </p>
                </div>
              </div>
            </div>

            {/* Store Statistics */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
              <h2 className="text-2xl font-semibold text-gray-800 mb-8">
                Store Statistics
              </h2>

              <div className="space-y-6">
                {stats.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <p className="text-gray-500">
                        {item.title}
                      </p>

                      <h3 className="text-3xl font-bold text-gray-800 mt-1">
                        {item.value}
                      </h3>
                    </div>

                    <div
                      className={`w-16 h-16 rounded-xl flex items-center justify-center text-2xl ${item.bg} ${item.color}`}
                    >
                      {item.icon}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        
      </div>
    </div>
  );
};

export default Dashboard;