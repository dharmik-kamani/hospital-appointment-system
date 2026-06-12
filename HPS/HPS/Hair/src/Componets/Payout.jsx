import React, { useState } from "react";

const initialData = [
  {
    id: "EVR-1245",
    customer: "Sophia C.",
    order: "EVR-1245",
    amount: 456,
    date: "18 Sep,24 03:45 PM",
    status: "Paid",
  },
  {
    id: "EVR-1245",
    customer: "James D.",
    order: "EVR-1245",
    amount: 763,
    date: "18 Sep,24 03:45 PM",
    status: "Paid",
  },
  {
    id: "EVR-1245",
    customer: "Olivia E.",
    order: "EVR-1245",
    amount: 118,
    date: "18 Sep,24 03:45 PM",
    status: "Pending",
  },
];

const Payout = () => {
  const [data, setData] = useState(initialData);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [page, setPage] = useState(1);

  const rowsPerPage = 5;

  // 🔍 Search + Filter
  const filteredData = data.filter((item) => {
    return (
      (filterStatus === "All" || item.status === filterStatus) &&
      item.customer.toLowerCase().includes(search.toLowerCase())
    );
  });

  // 📄 Pagination
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const paginatedData = filteredData.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  // 🎨 Status Styles
  const getStatusStyle = (status) => {
    if (status === "Paid") return "bg-green-100 text-green-600";
    if (status === "Pending") return "bg-yellow-100 text-yellow-600";
    return "bg-red-100 text-red-600";
  };

  // 🔁 Change Status
  const toggleStatus = (index) => {
    const newData = [...data];
    newData[index].status =
      newData[index].status === "Paid" ? "Pending" : "Paid";
    setData(newData);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* Header */}
      <h1 className="text-xl font-semibold mb-4">Orders</h1>

      {/* Controls */}
      <div className="flex justify-between mb-4">

        <input
          type="text"
          placeholder="Search by customer..."
          className="border px-3 py-2 rounded-md w-64"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border px-3 py-2 rounded-md"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option>All</option>
          <option>Paid</option>
          <option>Pending</option>
        </select>

      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="p-3 text-left">Order ID</th>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Order Ref</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.map((item, i) => (
              <tr key={i} className="border-t hover:bg-gray-50">

                <td className="p-3">{item.id}</td>
                <td className="p-3">{item.customer}</td>
                <td className="p-3">{item.order}</td>
                <td className="p-3">{item.amount}</td>
                <td className="p-3">{item.date}</td>

                {/* Status */}
                <td className="p-3">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${getStatusStyle(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </td>

                {/* Actions */}
                <td className="p-3 flex gap-3">

                  <button
                    onClick={() => toggleStatus(i)}
                    className="text-xs px-2 py-1 border rounded"
                  >
                    Toggle
                  </button>

                  <button className="text-blue-600 text-sm">
                    Details
                  </button>

                </td>

              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer */}
        <div className="flex justify-between items-center p-4 text-sm">

          <span>
            Page {page} of {totalPages}
          </span>

          <div className="flex gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="px-3 py-1 border rounded"
            >
              Prev
            </button>

            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="px-3 py-1 border rounded"
            >
              Next
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Payout;