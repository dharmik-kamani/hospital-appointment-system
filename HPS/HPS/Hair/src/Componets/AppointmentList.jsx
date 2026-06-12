import React from "react";
import {
  FiSearch,
  FiFilter,
  FiSettings,
  FiMoreHorizontal,
} from "react-icons/fi";
import { FaPlus } from "react-icons/fa";

const AppointmentList = () => {
  const appointments = [
    {
      id: 1,
      patient: "Abu Isthiyak",
      department: "Gastroenterology",
      doctor: "Joe Larson",
      serial: "05",
      date: "18/12/2020",
      status: "Waiting",
    },
    {
      id: 2,
      patient: "John Smith",
      department: "Cardiology",
      doctor: "Emma Watson",
      serial: "06",
      date: "19/12/2020",
      status: "Visited",
    },
    {
      id: 3,
      patient: "Sara Ali",
      department: "Neurology",
      doctor: "David Lee",
      serial: "07",
      date: "20/12/2020",
      status: "Canceled",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f7fb] p-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
        <div>
          <h1 className="text-5xl font-semibold text-[#1d3557]">
            Appointment List
          </h1>

          <div className="flex flex-wrap gap-3 mt-4 text-sm font-medium text-gray-500 uppercase tracking-wide">
            <span>TODAY'S TOTAL (150)</span>
            <span>|</span>
            <span>VISITED (47)</span>
            <span>|</span>
            <span>WAITING (12)</span>
            <span>|</span>
            <span>CANCELED (1)</span>
          </div>
        </div>

        {/* Add Button */}
        <button className="bg-[#06b48b] hover:bg-[#059a76] text-white px-8 py-4 rounded-md flex items-center gap-3 text-lg font-semibold shadow-sm">
          <FaPlus />
          Add Appointment
        </button>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden">
        {/* Top Controls */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4 p-6 border-b border-gray-200">
          {/* Left Buttons */}
          <div className="flex items-center gap-4">
            <select className="border border-gray-300 rounded-lg px-5 py-3 text-gray-500 outline-none">
              <option>Bulk Action</option>
              <option>Delete</option>
              <option>Export</option>
            </select>

            <button className="bg-gray-100 text-gray-400 px-8 py-3 rounded-lg font-semibold">
              Apply
            </button>
          </div>

          {/* Right Icons */}
          <div className="flex items-center">
            <button className="px-5 text-2xl text-[#506690]">
              <FiSearch />
            </button>

            <div className="h-10 border-r border-gray-300"></div>

            <button className="px-5 text-2xl text-[#506690] relative">
              <FiFilter />

              <span className="absolute top-0 right-4 w-3 h-3 bg-green-500 rounded-full"></span>
            </button>

            <button className="px-5 text-2xl text-[#506690]">
              <FiSettings />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px]">
            <thead className="bg-white border-b border-gray-200">
              <tr className="text-left text-[#7d8fb3] text-lg">
                <th className="px-6 py-5">
                  <input type="checkbox" className="w-5 h-5" />
                </th>

                <th className="px-6 py-5 font-medium">Patient</th>

                <th className="px-6 py-5 font-medium">
                  Department
                </th>

                <th className="px-6 py-5 font-medium">Doctor</th>

                <th className="px-6 py-5 font-medium">
                  Serial No
                </th>

                <th className="px-6 py-5 font-medium">Date</th>

                <th className="px-6 py-5 font-medium">Status</th>

                <th className="px-6 py-5"></th>
              </tr>
            </thead>

            <tbody>
              {appointments.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition"
                >
                  {/* Checkbox */}
                  <td className="px-6 py-6">
                    <input
                      type="checkbox"
                      className="w-5 h-5"
                    />
                  </td>

                  {/* Patient */}
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#dff5ee] flex items-center justify-center text-[#06b48b] font-bold">
                        {item.patient.charAt(0)}
                      </div>

                      <span className="font-semibold text-[#1d3557] text-lg">
                        {item.patient}
                      </span>
                    </div>
                  </td>

                  {/* Department */}
                  <td className="px-6 py-6 text-[#506690] text-lg">
                    {item.department}
                  </td>

                  {/* Doctor */}
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-200"></div>

                      <span className="font-semibold text-[#1d3557] text-lg">
                        {item.doctor}
                      </span>
                    </div>
                  </td>

                  {/* Serial */}
                  <td className="px-6 py-6 text-[#506690] text-lg">
                    {item.serial}
                  </td>

                  {/* Date */}
                  <td className="px-6 py-6 text-[#506690] text-lg">
                    {item.date}
                  </td>

                  {/* Status */}
                  <td className="px-6 py-6">
                    <span
                      className={`font-semibold text-lg ${
                        item.status === "Waiting"
                          ? "text-cyan-500"
                          : item.status === "Visited"
                          ? "text-green-500"
                          : "text-red-500"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  {/* More */}
                  <td className="px-6 py-6 text-2xl text-gray-400">
                    <FiMoreHorizontal />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AppointmentList;