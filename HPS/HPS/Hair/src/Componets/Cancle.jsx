import React from "react";
import { FiSearch, FiFilter } from "react-icons/fi";
import { HiOutlineDownload } from "react-icons/hi";

const data = Array(10).fill({
  CancleId: "EVR-1245",
  AppoId: "EVR-1245",
  burbar: "EVR-1245",
  user: "EVR-1245",
  style: "Hair",
  issue: "time",
  date: "18 Sep,24",
  status: "Requested",
});

const getStatusStyle = (status) => {
  switch (status) {
    case "Approved":
      return "bg-green-100 text-green-600";
    case "Rejected":
      return "bg-red-100 text-red-600";
    default:
      return "bg-yellow-100 text-yellow-600";
  }
};

const Cancle = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* Title */}
      <h1 className="text-xl font-semibold mb-4">Return Request</h1>

      {/* Top Controls */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex gap-3">

          {/* Search */}
          <div className="flex items-center bg-white border rounded-md px-3 py-2 w-64">
            <FiSearch className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search"
              className="outline-none text-sm w-full"
            />
          </div>

          {/* Filter */}
          <button className="flex items-center gap-2 border bg-white px-4 py-2 rounded-md text-sm">
            <FiFilter />
            Filters
          </button>
        </div>

        {/* Download */}
        <button className="border bg-white p-2 rounded-md">
          <HiOutlineDownload />
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              {[
                "Cancle ID",
                "App ID",
                "barbar",
                "User",
                "Style",
                "Issue",
                "Date",
                "Status",
                "Action",
              ].map((head, i) => (
                <th key={i} className="px-4 py-3 font-medium">
                  {head}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((item, i) => (
              <tr key={i} className="border-t hover:bg-gray-50">

                <td className="px-4 py-3">{item.CancleId}</td>
                <td className="px-4 py-3">{item.AppoId}</td>
                <td className="px-4 py-3">{item.burbar}</td>
                <td className="px-4 py-3">{item.user}</td>
                <td className="px-4 py-3">{item.style}</td>
                <td className="px-4 py-3">{item.issue}</td>
                <td className="px-4 py-3">{item.date}</td>

                {/* Status */}
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${getStatusStyle(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </td>

                {/* Action */}
                <td className="px-4 py-3 text-blue-600 cursor-pointer">
                  Details
                </td>

              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer */}
        <div className="flex justify-between items-center p-4 text-sm text-gray-500">

          <span>Showing 1–10 out of 50 results</span>

          <div className="flex items-center gap-4">

            <div className="flex items-center gap-2">
              <span>Rows per page</span>
              <select className="border rounded px-2 py-1 text-sm">
                <option>10</option>
                <option>20</option>
              </select>
            </div>

            {/* Pagination */}
            <div className="flex items-center gap-2">
              <button className="px-2 py-1">{`<`}</button>
              <button className="px-3 py-1 bg-blue-100 text-blue-600 rounded">
                1
              </button>
              <button className="px-2 py-1">2</button>
              <button className="px-2 py-1">3</button>
              <span>...</span>
              <button className="px-2 py-1">{`>`}</button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Cancle;