
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  CarFront,
  Wrench,
  Fuel,
  IndianRupee
} from "lucide-react";
import "./App.css";

function VehicleDetails() {
  const { id } = useParams();

  const [vehicle, setVehicle] = useState(null);
  const [services, setServices] = useState([]);
  const [fuelRecords, setFuelRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchVehicleDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const [vehicleResponse, serviceResponse, fuelResponse] =
          await Promise.all([
            axios.get("http://localhost:5000/api/vehicles"),
            axios.get(`http://localhost:5000/api/services/vehicle/${id}`),
            axios.get(`http://localhost:5000/api/fuel/vehicle/${id}`)
          ]);

        const foundVehicle = vehicleResponse.data.data.find(
          (item) => item._id === id
        );

        if (!foundVehicle) {
          setError("Vehicle not found.");
          return;
        }

        setVehicle(foundVehicle);
        setServices(serviceResponse.data.data || []);
        setFuelRecords(fuelResponse.data.data || []);
      } catch (err) {
        console.error("Unable to load vehicle details:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load vehicle details. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchVehicleDetails();
  }, [id]);

  const serviceExpenses = services.reduce(
    (total, item) => total + Number(item.serviceCost || 0),
    0
  );

  const fuelExpenses = fuelRecords.reduce(
    (total, item) => total + Number(item.totalCost || 0),
    0
  );

  if (loading) {
    return <div className="details-page">Loading vehicle details...</div>;
  }

  if (error || !vehicle) {
    return (
      <div className="details-page">
        <h2>{error || "Vehicle not found."}</h2>
        <Link to="/">Back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="details-page">
      <Link to="/" className="text-btn">
        <ArrowLeft size={18} /> Back to Dashboard
      </Link>

      <div className="details-header">
        <CarFront size={45} />
        <div>
          <h1>{vehicle.vehicleName} {vehicle.vehicleModel}</h1>
          <p>{vehicle.registrationNumber}</p>
        </div>
      </div>

      <section className="details-grid">
        <div className="details-card">
          <CarFront />
          <h3>Vehicle Information</h3>
          <p>Type: {vehicle.vehicleType}</p>
          <p>Fuel: {vehicle.fuelType}</p>
          <p>Year: {vehicle.manufacturingYear || "Not specified"}</p>
          <p>Owner: {vehicle.ownerName || "Not specified"}</p>
        </div>

        <div className="details-card">
          <Wrench />
          <h3>Service Expenses</h3>
          <h2>₹{serviceExpenses.toLocaleString("en-IN")}</h2>
          <p>{services.length} service records</p>
        </div>

        <div className="details-card">
          <Fuel />
          <h3>Fuel Expenses</h3>
          <h2>₹{fuelExpenses.toLocaleString("en-IN")}</h2>
          <p>{fuelRecords.length} fuel records</p>
        </div>

        <div className="details-card">
          <IndianRupee />
          <h3>Total Expenses</h3>
          <h2>₹{(serviceExpenses + fuelExpenses).toLocaleString("en-IN")}</h2>
          <p>Service + Fuel</p>
        </div>
      </section>

      <section className="panel details-history">
        <h2>Service History</h2>

        {services.length === 0 ? (
          <p>No service records found.</p>
        ) : (
          services.map((item) => (
            <div className="history-item" key={item._id}>
              <div>
                <h4>{item.serviceType}</h4>
                <p>
                  {new Date(item.serviceDate).toLocaleDateString("en-IN")}
                </p>
                <small>{item.serviceCenter || "Service center not specified"}</small>
              </div>
              <strong>₹{Number(item.serviceCost || 0).toLocaleString("en-IN")}</strong>
            </div>
          ))
        )}
      </section>

      <section className="panel details-history">
        <h2>Fuel History</h2>

        {fuelRecords.length === 0 ? (
          <p>No fuel records found.</p>
        ) : (
          fuelRecords.map((item) => (
            <div className="history-item" key={item._id}>
              <div>
                <h4>{item.fuelType} Refill</h4>
                <p>
                  {new Date(item.fuelDate).toLocaleDateString("en-IN")}
                </p>
                <small>
                  {item.quantity} litres/units · Odometer: {item.odometer}
                </small>
              </div>
              <strong>₹{Number(item.totalCost || 0).toLocaleString("en-IN")}</strong>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default VehicleDetails;
