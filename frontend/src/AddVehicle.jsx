
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, CarFront } from "lucide-react";

function AddVehicle() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    vehicleName: "",
    vehicleModel: "",
    registrationNumber: "",
    fuelType: "Petrol",
    manufacturingYear: "",
    ownerName: "",
    vehicleType: "Bike"
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await axios.post(
        "http://localhost:5000/api/vehicles/add",
        {
          ...form,
          manufacturingYear: Number(form.manufacturingYear)
        }
      );

      alert("Vehicle added successfully!");
      navigate("/");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to add vehicle."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <button className="back-btn" onClick={() => navigate("/")}>
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <div className="form-card">
        <div className="form-title">
          <CarFront size={35} />
          <h2>Add New Vehicle</h2>
          <p>Enter your vehicle information below.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Vehicle Name</label>
          <input
            name="vehicleName"
            placeholder="e.g. Bajaj Pulsar"
            value={form.vehicleName}
            onChange={handleChange}
            required
          />

          <label>Vehicle Model</label>
          <input
            name="vehicleModel"
            placeholder="e.g. N160"
            value={form.vehicleModel}
            onChange={handleChange}
            required
          />

          <label>Registration Number</label>
          <input
            name="registrationNumber"
            placeholder="e.g. KA25AB1234"
            value={form.registrationNumber}
            onChange={handleChange}
            required
          />

          <label>Vehicle Type</label>
          <select
            name="vehicleType"
            value={form.vehicleType}
            onChange={handleChange}
          >
            <option>Bike</option>
            <option>Car</option>
            <option>Scooter</option>
            <option>Other</option>
          </select>

          <label>Fuel Type</label>
          <select
            name="fuelType"
            value={form.fuelType}
            onChange={handleChange}
          >
            <option>Petrol</option>
            <option>Diesel</option>
            <option>Electric</option>
            <option>CNG</option>
            <option>Hybrid</option>
          </select>

          <label>Manufacturing Year</label>
          <input
            type="number"
            name="manufacturingYear"
            placeholder="2026"
            min="1900"
            max="2100"
            value={form.manufacturingYear}
            onChange={handleChange}
          />

          <label>Owner Name</label>
          <input
            name="ownerName"
            placeholder="Enter owner name"
            value={form.ownerName}
            onChange={handleChange}
          />

          {message && <p className="error-message">{message}</p>}

          <button
            type="submit"
            className="primary-btn submit-btn"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Vehicle"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddVehicle;
