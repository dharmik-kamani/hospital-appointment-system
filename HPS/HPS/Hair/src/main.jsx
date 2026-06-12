import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App.jsx";
import Login from "./Login.jsx"
import BaseLayout from "./Baselaout.jsx";
import Dashboard from "./Componets/Dashboard.jsx";
import New from "./Componets/DoctorNurse.jsx";
import Cancle from "./Componets/Cancle.jsx";
import Payout from "./Componets/Payout.jsx";
import AppointmentList from "./Componets/AppointmentList.jsx";
import DoctorNurse from "./Componets/DoctorNurse.jsx";
import AddDoctor from "./Componets/AddDoctor.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<BaseLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/AppoimentList" element={< AppointmentList/>} />
          <Route path="/Patient" element={<New />} />
          <Route path="/DoctorNurse" element={<DoctorNurse/>} />
          <Route path="/Cancle" element={<Cancle />} />
          <Route path="/AddDoctor" element={<AddDoctor />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);