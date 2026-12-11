
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft, Gauge, Fuel, CarFront,
  TrendingUp
} from "lucide-react";

function Mileage() {
  const [vehicles, setVehicles] = useState([]);
  const [fuelRecords, setFuelRecords] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [vehicleResponse, fuelResponse] = await Promise.all([
          axios.get("http://localhost:5000/api/vehicles"),
          axios.get("http://localhost:5000/api/fuel")
        ]);

        setVehicles(vehicleResponse.data.data);
        setFuelRecords(fuelResponse.data.data);
      } catch (error) {
        console.error("Unable to load mileage data:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const vehicleRecords = fuelRecords
    .filter((record) =>
      selectedVehicle === "all" ||
      record.vehicle?._id === selectedVehicle
    )
    .filter((record) => record.odometer !== undefined)
    .sort((a, b) =>
      new Date(a.fuelDate) - new Date(b.fuelDate)
    );

  // Full-tank-to-full-tank mileage calculation.
  // A full tank must be marked in the fuel record notes as "Full tank".
  const mileageResults = [];

  for (let i = 1; i < vehicleRecords.length; i++) {
    const previous = vehicleRecords[i - 1];
    const current = vehicleRecords[i];

    const previousFullTank =
      /full[\s-]*tank/i.test(previous.notes || "");

    const currentFullTank =
      /full[\s-]*tank/i.test(current.notes || "");

    if (
      previous.vehicle?._id !== current.vehicle?._id ||
      !previousFullTank ||
      !currentFullTank
    ) {
      continue;
    }

    const distance = Number(current.odometer) -
      Number(previous.odometer);

    const fuelUsed = Number(current.quantity);

    if (distance > 0 && fuelUsed > 0) {
      mileageResults.push({
        id: current._id,
        vehicle: current.vehicle,
        date: current.fuelDate,
        distance,
        fuelUsed,
        mileage: distance / fuelUsed
      });
    }
  }

  const averageMileage = mileageResults.length > 0
    ? mileageResults.reduce(
        (total, item) => total + item.distance, 0
      ) / mileageResults.reduce(
        (total, item) => total + item.fuelUsed, 0
      )
    : 0;

  return (
    <div className="form-page">
      <div className="form-container service-history-container">

        <Link to="/" className="back-link">
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <div className="form-heading">
          <Gauge size={35} />
          <h2>Mileage Calculator</h2>
          <p>Track your vehicle's fuel efficiency.</p>
        </div>

        <label>Select Vehicle</label>
        <select
          value={selectedVehicle}
          onChange={(e) => setSelectedVehicle(e.target.value)}
        >
          <option value="all">All Vehicles</option>
          {vehicles.map((vehicle) => (
            <option key={vehicle._id} value={vehicle._id}>
              {vehicle.vehicleName} {vehicle.vehicleModel} - {vehicle.registrationNumber}
            </option>
          ))}
        </select>

        <div className="service-summary">
          <div>
            <Gauge />
            <p>Average Mileage</p>
            <h2>{averageMileage > 0
              ? `${averageMileage.toFixed(2)} km/l`
              : "Not available"}
            </h2>
          </div>

          <div>
            <TrendingUp />
            <p>Calculated Trips</p>
            <h2>{mileageResults.length}</h2>
          </div>
        </div>

        <div className="history-heading">
          <h3>Mileage History</h3>
        </div>

        {loading ? (
          <p>Loading mileage records...</p>
        ) : mileageResults.length === 0 ? (
          <div className="empty-state">
            <Fuel size={45} />
            <h3>No mileage data yet</h3>
            <p>
              Add at least two consecutive full-tank fuel records
              with odometer readings. Enter "Full tank" in the Notes
              field for each full-tank refill.
            </p>
            <Link to="/add-fuel" className="primary-btn">
              Add Fuel Record
            </Link>
          </div>
        ) : (
          <div className="service-list">
            {mileageResults.map((item) => (
              <div className="service-card" key={item.id}>
                <div className="service-card-heading">
                  <CarFront size={22} />
                  <div>
                    <h3>
                      {item.vehicle?.vehicleName || "Vehicle"} Mileage
                    </h3>
                    <p>
                      {new Date(item.date).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                  <strong>{item.mileage.toFixed(2)} km/l</strong>
                </div>

                <div className="service-details">
                  <p>Distance: {item.distance} km</p>
                  <p>Fuel consumed: {item.fuelUsed} litres</p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default Mileage;
