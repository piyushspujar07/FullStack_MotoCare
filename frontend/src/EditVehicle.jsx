
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { CarFront, ArrowLeft, Save } from "lucide-react";
import { Link } from "react-router-dom";

function EditVehicle() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    vehicleName: "",
    vehicleModel: "",
    registrationNumber: "",
    vehicleType: "Bike",
    fuelType: "Petrol",
    manufacturingYear: "",
    ownerName: ""
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/vehicles`
        );

        const vehicle = response.data.data.find(
          (item) => item._id === id
        );

        if (!vehicle) {
          alert("Vehicle not found");
          navigate("/");
          return;
        }

        setForm({
          vehicleName: vehicle.vehicleName || "",
          vehicleModel: vehicle.vehicleModel || "",
          registrationNumber: vehicle.registrationNumber || "",
          vehicleType: vehicle.vehicleType || "Bike",
          fuelType: vehicle.fuelType || "Petrol",
          manufacturingYear: vehicle.manufacturingYear || "",
          ownerName: vehicle.ownerName || ""
        });
      } catch (error) {
        alert("Unable to load vehicle details");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchVehicle();
  }, [id, navigate]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/vehicles/${id}`,
        {
          ...form,
          manufacturingYear: form.manufacturingYear
            ? Number(form.manufacturingYear)
            : undefined
        }
      );

      alert("Vehicle updated successfully!");
      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message || "Unable to update vehicle"
      );
    }
  };

  if (loading) return <h2>Loading vehicle details...</h2>;

  return (
    <div className="form-page">
      <div className="form-container">
        <Link to="/" className="back-link">
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <div className="form-heading">
          <CarFront size={35} />
          <h2>Edit Vehicle</h2>
          <p>Update your vehicle information.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Vehicle Name</label>
          <input
            name="vehicleName"
            value={form.vehicleName}
            onChange={handleChange}
            required
          />

          <label>Vehicle Model</label>
          <input
            name="vehicleModel"
            value={form.vehicleModel}
            onChange={handleChange}
            required
          />

          <label>Registration Number</label>
          <input
            name="registrationNumber"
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
            required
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
            value={form.manufacturingYear}
            onChange={handleChange}
          />

          <label>Owner Name</label>
          <input
            name="ownerName"
            value={form.ownerName}
            onChange={handleChange}
          />

          <button type="submit" className="primary-btn">
            <Save size={18} /> Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditVehicle;
