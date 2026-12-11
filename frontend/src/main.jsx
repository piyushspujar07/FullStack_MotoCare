
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App.jsx";
import AddVehicle from "./AddVehicle.jsx";
import EditVehicle from "./EditVehicle.jsx";
import AddService from "./AddService.jsx";
import ServiceHistory from "./ServiceHistory.jsx";
import AddFuel from "./AddFuel.jsx";
import FuelHistory from "./FuelHistory.jsx";
import Mileage from "./Mileage.jsx";
import Reminders from "./Reminders.jsx";
import VehicleDetails from "./VehicleDetails.jsx";

import "./index.css";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/add-vehicle" element={<AddVehicle />} />
        <Route path="/edit-vehicle/:id" element={<EditVehicle />} />
        <Route path="/add-service" element={<AddService />} />
        <Route path="/service-history" element={<ServiceHistory />} />
        <Route path="/add-fuel" element={<AddFuel />} />
        <Route path="/fuel-history" element={<FuelHistory />} />
        <Route path="/mileage" element={<Mileage />} />
        <Route path="/reminders" element={<Reminders />} />
        <Route path="/vehicle/:id" element={<VehicleDetails />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
