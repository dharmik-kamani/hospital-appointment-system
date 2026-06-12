import React, { useState } from "react";

import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

const AddDoctor = () => {
  const [content, setContent] = useState("");
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="bg-white rounded-xl shadow-md p-6">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-800 mb-8">
          Add Doctor/Nurse
        </h2>

        {/* Form */}
        <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* First Name */}
          <div>
            <label className="block mb-2 font-medium">First Name</label>
            <input
              type="text"
              placeholder="First Name"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block mb-2 font-medium">Last Name</label>
            <input
              type="text"
              placeholder="Last Name"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block mb-2 font-medium">Gender</label>
            <select className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-400">
              <option>Select Gender</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>

          {/* DOB */}
          <div>
            <label className="block mb-2 font-medium">Date of Birth</label>
            <input
              type="date"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-2 font-medium">Phone</label>
            <input
              type="text"
              placeholder="Phone no"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              placeholder="Email"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 font-medium">Password</label>
            <input
              type="password"
              placeholder="Password"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block mb-2 font-medium">Address</label>
            <input
              type="text"
              placeholder="Address"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          {/* Designation */}
          <div>
            <label className="block mb-2 font-medium">Designation</label>
            <input
              type="text"
              placeholder="Designation"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          {/* Department */}
          <div>
            <label className="block mb-2 font-medium">Department</label>
            <select className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-400">
              <option>Select Department</option>
              <option>Cardiology</option>
              <option>Neurology</option>
              <option>Orthopedic</option>
            </select>
          </div>

          {/* Specialist */}
          <div>
            <label className="block mb-2 font-medium">Specialist</label>
            <input
              type="text"
              placeholder="Specialist"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          {/* Upload Photo */}
          <div>
            <label className="block mb-2 font-medium">Upload Photo</label>
            <input
              type="file"
              className="w-full border rounded-lg px-4 py-2 bg-white"
            />
          </div>

          {/* National ID */}
          <div>
            <label className="block mb-2 font-medium">National ID</label>
            <input
              type="file"
              className="w-full border rounded-lg px-4 py-2 bg-white"
            />
          </div>

          {/* Certificates */}
          <div>
            <label className="block mb-2 font-medium">Certificates</label>
            <input
              type="file"
              multiple
              className="w-full border rounded-lg px-4 py-2 bg-white"
            />
          </div>

          {/* Joining Date */}
          <div>
            <label className="block mb-2 font-medium">Joining Date</label>
            <input
              type="date"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block mb-2 font-medium">Status</label>
            <select className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-400">
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        </form>

        <div className="mt-5">
          <CKEditor className="h-96"
            editor={ClassicEditor}
            data="<p>Hello World!</p>"
            onChange={(event, editor) => {
              const data = editor.getData();
              setContent(data);
            }}
          />
        </div>

        {/* Button */}
        <button className="mt-8 bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold transition duration-300">
          Add Doctor/Nurse
        </button>
      </div>
    </div>
  );
};

export default AddDoctor;
