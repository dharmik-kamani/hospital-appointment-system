import React from "react";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-6">
      <div className="bg-white rounded-xl shadow-lg grid md:grid-cols-2 w-full max-w-6xl overflow-hidden">

        <div className="p-10 flex flex-col justify-center">
          <h1 className="text-xl font-semibold mb-10">EverLuvd.</h1>

          <h2 className="text-2xl font-bold">Log In</h2>
          <p className="text-gray-500 mb-6">Welcome back, jump back in!</p>

          <input
            type="email"
            placeholder="admin@everluvd.com"
            className="border p-2 rounded mb-4"
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-2 rounded mb-4"
          />

          <Link to="/dashboard">
            <button className="bg-teal-400 text-white py-2 rounded w-full">
              Login
            </button>
          </Link>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=900"
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </div>
  );
};

export default Login;