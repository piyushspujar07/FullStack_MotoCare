
import {
  LayoutDashboard,
  CarFront,
  Wrench,
  Fuel,
  Bell,
  Settings,
  Plus,
  Search,
  IndianRupee,
  Activity,
  Trash2,
  Pencil
} from "lucide-react";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./App.css";

function App() {
  const [vehicles, setVehicles] = useState([]);
  const [services, setServices] = useState([]);
  const [fuelRecords, setFuelRecords] = useState([]);

  const fetchVehicles = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/vehicles"
      );
      setVehicles(response.data.data);
    } catch (error) {
      console.error("Unable to fetch vehicles:", error.message);
    }
  };

  const fetchServices = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/services"
      );
      setServices(response.data.data);
    } catch (error) {
      console.error("Unable to fetch services:", error.message);
    }
  };

  const fetchFuelRecords = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/fuel"
      );
      setFuelRecords(response.data.data);
    } catch (error) {
      console.error("Unable to fetch fuel records:", error.message);
    }
  };

  useEffect(() => {
    fetchVehicles();
    fetchServices();
    fetchFuelRecords();
  }, []);

  const deleteVehicle = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this vehicle?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/vehicles/${id}`
      );

      alert("Vehicle deleted successfully!");
      fetchVehicles();
    } catch (error) {
      alert(
        error.response?.data?.message || "Unable to delete vehicle."
      );
    }
  };

  // Expense calculations
  const serviceExpenses = services.reduce(
    (total, service) =>
      total + Number(service.serviceCost || 0),
    0
  );

  const fuelExpenses = fuelRecords.reduce(
    (total, record) =>
      total + Number(record.totalCost || 0),
    0
  );

  const totalExpenses = serviceExpenses + fuelExpenses;

  const totalFuelQuantity = fuelRecords.reduce(
    (total, record) =>
      total + Number(record.quantity || 0),
    0
  );

  // Date calculations
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const next30Days = new Date(today);
  next30Days.setDate(next30Days.getDate() + 30);
  next30Days.setHours(23, 59, 59, 999);

  // Overdue services
  const overdueServices = services.filter((service) => {
    if (!service.nextServiceDate) return false;

    const dueDate = new Date(service.nextServiceDate);
    dueDate.setHours(0, 0, 0, 0);

    return dueDate < today;
  }).length;

  // Upcoming services
  const upcomingServices = services.filter((service) => {
    if (!service.nextServiceDate) return false;

    const dueDate = new Date(service.nextServiceDate);
    dueDate.setHours(0, 0, 0, 0);

    return dueDate >= today && dueDate <= next30Days;
  }).length;

  const totalPendingReminders =
    overdueServices + upcomingServices;

  // Dashboard reminder preview
  const reminderList = services
    .filter((service) => {
      if (!service.nextServiceDate) return false;

      const dueDate = new Date(service.nextServiceDate);
      dueDate.setHours(0, 0, 0, 0);

      return dueDate <= next30Days;
    })
    .sort(
      (a, b) =>
        new Date(a.nextServiceDate) -
        new Date(b.nextServiceDate)
    );

  // Recent activity: combine service and fuel records
  const recentActivity = [
    ...services.map((service) => ({
      id: service._id,
      type: "service",
      title: service.serviceType || "Service",
      vehicle: service.vehicle?.vehicleName || "Vehicle",
      registration:
        service.vehicle?.registrationNumber || "",
      date: service.serviceDate,
      amount: Number(service.serviceCost || 0)
    })),

    ...fuelRecords.map((record) => ({
      id: record._id,
      type: "fuel",
      title: "Fuel Refill",
      vehicle: record.vehicle?.vehicleName || "Vehicle",
      registration:
        record.vehicle?.registrationNumber || "",
      date: record.fuelDate,
      amount: Number(record.totalCost || 0)
    }))
  ]
    .filter(
      (item) =>
        item.date && !Number.isNaN(new Date(item.date).getTime())
    )
    .sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    )
    .slice(0, 5);

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <CarFront size={30} />
          <h2>MotoCare</h2>
        </div>

        <p className="menu-title">MAIN MENU</p>

        <nav>
          <Link to="/" className="active">
            <LayoutDashboard /> Dashboard
          </Link>

          <Link to="/">
            <CarFront /> My Vehicles
          </Link>

          <Link to="/service-history">
            <Wrench /> Service History
          </Link>

          <Link to="/fuel-history">
            <Fuel /> Fuel Expenses
          </Link>

          <Link to="/mileage">
            <Activity /> Mileage Calculator
          </Link>

          <Link to="/reminders">
            <Bell /> Reminders
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <Link to="/">
            <Settings /> Settings
          </Link>
          <p>© 2026 MotoCare</p>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="main">

        {/* Header */}
        <header className="topbar">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome back! Here's your vehicle overview.</p>
          </div>

          <div className="profile">
            <Link
              to="/reminders"
              className="notification-bell"
            >
              <Bell size={22} />

              {totalPendingReminders > 0 && (
                <span className="notification-count">
                  {totalPendingReminders > 99
                    ? "99+"
                    : totalPendingReminders}
                </span>
              )}
            </Link>

            <div className="avatar">P</div>
            <span>My Account</span>
          </div>
        </header>

        {/* Welcome Section */}
        <section className="welcome">
          <div>
            <h1>Your Vehicle, Our Care.</h1>
            <p>
              Manage your vehicles and keep track of maintenance.
            </p>
          </div>

          <Link to="/add-vehicle" className="primary-btn">
            <Plus size={18} /> Add Vehicle
          </Link>
        </section>

        {/* Statistics */}
        <section className="stats">

          <div className="stat-card">
            <div className="stat-icon blue">
              <CarFront />
            </div>
            <p>Total Vehicles</p>
            <h2>{vehicles.length}</h2>
            <small>Registered vehicles</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <Wrench />
            </div>
            <p>Service Reminders</p>
            <h2>{totalPendingReminders}</h2>
            <small>
              {overdueServices} overdue · {upcomingServices} due soon
            </small>
            <Link to="/reminders" className="text-btn">
              View Reminders
            </Link>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <IndianRupee />
            </div>
            <p>Total Expenses</p>
            <h2>
              ₹{totalExpenses.toLocaleString("en-IN")}
            </h2>
            <small>
              Service: ₹{serviceExpenses.toLocaleString("en-IN")} ·
              Fuel: ₹{fuelExpenses.toLocaleString("en-IN")}
            </small>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">
              <Activity />
            </div>
            <p>Fuel Records</p>
            <h2>{fuelRecords.length}</h2>
            <small>
              {totalFuelQuantity.toFixed(2)} litres / units recorded
            </small>
          </div>

        </section>

        {/* Vehicles and Reminders */}
        <section className="content-grid">

          {/* My Vehicles */}
          <div className="panel">
            <div className="panel-heading">
              <h3>My Vehicles</h3>
              <Link to="/add-vehicle" className="text-btn">
                Add New
              </Link>
            </div>

            {vehicles.length === 0 ? (
              <div className="empty-state">
                <CarFront size={48} />
                <h3>No vehicles added yet</h3>
                <p>
                  Add your first vehicle to start tracking maintenance.
                </p>

                <Link
                  to="/add-vehicle"
                  className="primary-btn"
                >
                  <Plus size={17} /> Add Your First Vehicle
                </Link>
              </div>
            ) : (
              <div className="vehicle-list">
                {vehicles.map((vehicle) => (
                  <div
                  className="vehicle-item"
                  key={vehicle._id}
                  onClick={() => window.location.href = `/vehicle/${vehicle._id}`}
                  style={{ cursor: "pointer" }}
                  >
                    <CarFront size={30} />

                    <div>
                      <h3>
                        {vehicle.vehicleName} {vehicle.vehicleModel}
                      </h3>
                      <p>
                        {vehicle.registrationNumber} · {vehicle.fuelType}
                      </p>
                    </div>

                    <Link
                      to={`/edit-vehicle/${vehicle._id}`}
                      className="edit-btn"
                      title="Edit vehicle"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <Pencil size={18} />
                    </Link>

                    <button
                      className="delete-btn"
                      onClick={(event) => {
                        event.stopPropagation();
                        deleteVehicle(vehicle._id);
                      }}
                      title="Delete vehicle"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Upcoming Reminders */}
          <div className="panel reminders">
            <div className="panel-heading">
              <h3>Upcoming Reminders</h3>

              <Link
                to="/add-service"
                className="text-btn"
              >
                <Plus size={16} /> Add Service
              </Link>
            </div>

            {reminderList.length === 0 ? (
              <div className="empty-state">
                <Bell size={40} />
                <h3>No reminders</h3>
                <p>
                  Your upcoming service reminders will appear here.
                </p>
              </div>
            ) : (
              <div className="reminder-list">
                {reminderList.slice(0, 5).map((service) => {
                  const dueDate = new Date(
                    service.nextServiceDate
                  );
                  dueDate.setHours(0, 0, 0, 0);

                  const isOverdue = dueDate < today;

                  return (
                    <div
                      className="reminder-item"
                      key={service._id}
                    >
                      <div>
                        <h4>
                          {service.vehicle?.vehicleName || "Vehicle"}
                          {" - "}
                          {service.serviceType}
                        </h4>

                        <p>
                          {service.vehicle?.registrationNumber ||
                            "Registration unavailable"}
                        </p>

                        <small>
                          Due: {dueDate.toLocaleDateString("en-IN")}
                        </small>
                      </div>

                      <span
                        className={
                          isOverdue
                            ? "reminder-status overdue"
                            : "reminder-status upcoming"
                        }
                      >
                        {isOverdue ? "Overdue" : "Upcoming"}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <Link
              to="/reminders"
              className="text-btn"
            >
              View All Reminders
            </Link>
          </div>

        </section>

        {/* Recent Activity */}
        <section className="panel activity-panel">
          <div className="panel-heading">
            <h3>Recent Activity</h3>
            <Search />
          </div>

          {recentActivity.length === 0 ? (
            <p className="activity-empty">
              No recent activity yet. Add a service or fuel record
              to see it here.
            </p>
          ) : (
            <div className="recent-activity-list">
              {recentActivity.map((item) => (
                <div
                  className="recent-activity-item"
                  key={`${item.type}-${item.id}`}
                >
                  <div className="activity-icon">
                    {item.type === "service" ? (
                      <Wrench size={20} />
                    ) : (
                      <Fuel size={20} />
                    )}
                  </div>

                  <div className="activity-details">
                    <h4>{item.title}</h4>
                    <p>
                      {item.vehicle}
                      {item.registration
                        ? ` · ${item.registration}`
                        : ""}
                    </p>
                    <small>
                      {new Date(item.date).toLocaleDateString("en-IN")}
                    </small>
                  </div>

                  <div className="activity-amount">
                    ₹{item.amount.toLocaleString("en-IN")}
                  </div>
                </div>
              ))}
            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default App;
