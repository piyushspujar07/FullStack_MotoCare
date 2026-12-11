
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Fuel } from "lucide-react";

function AddFuel() {
  const navigate = useNavigate();

  const [vehicles, setVehicles] = useState([]);

  const [form, setForm] = useState({
    vehicle: "",
    fuelDate: "",
    fuelType: "Petrol",
    quantity: "",
    pricePerUnit: "",
    odometer: "",
    fuelStation: "",
    notes: ""
  });

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/vehicles"
        );

        setVehicles(response.data.data);

        if (response.data.data.length > 0) {
          setForm((previous) => ({
            ...previous,
            vehicle: response.data.data[0]._id
          }));
        }
      } catch (error) {
        alert("Unable to load vehicles");
      }
    };

    fetchVehicles();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const totalCost =
    Number(form.quantity || 0) *
    Number(form.pricePerUnit || 0);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/fuel/add",
        {
          ...form,
          quantity: Number(form.quantity),
          pricePerUnit: Number(form.pricePerUnit),
          odometer: form.odometer
            ? Number(form.odometer)
            : undefined
        }
      );

      alert("Fuel record added successfully!");
      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to add fuel record"
      );
    }
  };

  return (
    <div className="form-page">
      <div className="form-container">

        <Link to="/" className="back-link">
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <div className="form-heading">
          <Fuel size={35} />
          <h2>Add Fuel Record</h2>
          <p>Track your vehicle's fuel expenses.</p>
        </div>

        {vehicles.length === 0 ? (
          <p>Please add a vehicle before recording fuel.</p>
        ) : (
          <form onSubmit={handleSubmit}>

            <label>Select Vehicle</label>
            <select
              name="vehicle"
              value={form.vehicle}
              onChange={handleChange}
              required
            >
              {vehicles.map((vehicle) => (
                <option key={vehicle._id} value={vehicle._id}>
                  {vehicle.vehicleName} {vehicle.vehicleModel} - {vehicle.registrationNumber}
                </option>
              ))}
            </select>

            <label>Fuel Date</label>
            <input
              type="date"
              name="fuelDate"
              value={form.fuelDate}
              onChange={handleChange}
              required
            />

            <label>Fuel Type</label>
            <select
              name="fuelType"
              value={form.fuelType}
              onChange={handleChange}
              required
            >
              <option>Petrol</option>
              <option>Diesel</option>
              <option>CNG</option>
              <option>Electric</option>
            </select>

            <label>Quantity (Litres / Units)</label>
            <input
              type="number"
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
              min="0.01"
              step="0.01"
              required
            />

            <label>Price per Litre / Unit (₹)</label>
            <input
              type="number"
              name="pricePerUnit"
              value={form.pricePerUnit}
              onChange={handleChange}
              min="0"
              step="0.01"
              required
            />

            <div className="fuel-total">
              <p>Total Fuel Cost</p>
              <h2>₹{totalCost.toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              })}</h2>
            </div>

            <label>Odometer Reading (KM)</label>
            <input
              type="number"
              name="odometer"
              value={form.odometer}
              onChange={handleChange}
              min="0"
              placeholder="Enter current kilometre reading"
            />

            <label>Fuel Station</label>
            <input
              type="text"
              name="fuelStation"
              value={form.fuelStation}
              onChange={handleChange}
              placeholder="Enter petrol pump name"
            />

            <label>Notes</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Additional details"
            />

            <button type="submit" className="primary-btn">
              Save Fuel Record
            </button>

          </form>
        )}
      </div>
    </div>
  );
}

export default AddFuel;
