
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Wrench } from "lucide-react";

function AddService() {
  const navigate = useNavigate();

  const [vehicles, setVehicles] = useState([]);

  const [form, setForm] = useState({
    vehicle: "",
    serviceType: "General Service",
    serviceDate: "",
    serviceCost: "",
    serviceCenter: "",
    description: "",
    nextServiceDate: ""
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/services/add",
        {
          ...form,
          serviceCost: Number(form.serviceCost),
          nextServiceDate: form.nextServiceDate || undefined
        }
      );

      alert("Service record added successfully!");
      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to add service record"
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
          <Wrench size={35} />
          <h2>Add Service Record</h2>
          <p>Record your vehicle maintenance details.</p>
        </div>

        {vehicles.length === 0 ? (
          <p>Please add a vehicle before recording a service.</p>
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

            <label>Service Type</label>
            <select
              name="serviceType"
              value={form.serviceType}
              onChange={handleChange}
              required
            >
              <option>General Service</option>
              <option>Oil Change</option>
              <option>Repair</option>
              <option>Tyre Replacement</option>
              <option>Battery Replacement</option>
              <option>Other</option>
            </select>

            <label>Service Date</label>
            <input
              type="date"
              name="serviceDate"
              value={form.serviceDate}
              onChange={handleChange}
              required
            />

            <label>Service Cost (₹)</label>
            <input
              type="number"
              name="serviceCost"
              value={form.serviceCost}
              onChange={handleChange}
              min="0"
              required
            />

            <label>Service Center</label>
            <input
              type="text"
              name="serviceCenter"
              value={form.serviceCenter}
              onChange={handleChange}
              placeholder="Enter garage or service center"
            />

            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the work performed"
            />

            <label>Next Service Date</label>
            <input
              type="date"
              name="nextServiceDate"
              value={form.nextServiceDate}
              onChange={handleChange}
            />

            <button type="submit" className="primary-btn">
              Save Service Record
            </button>

          </form>
        )}
      </div>
    </div>
  );
}

export default AddService;
