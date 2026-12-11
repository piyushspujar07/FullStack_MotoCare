
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft, Fuel, IndianRupee,
  Droplets, Gauge, Plus
} from "lucide-react";

function FuelHistory() {
  const [fuelRecords, setFuelRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFuelRecords = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/fuel"
        );
        setFuelRecords(response.data.data);
      } catch (error) {
        console.error("Unable to fetch fuel records:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFuelRecords();
  }, []);

  const totalExpenses = fuelRecords.reduce(
    (total, record) => total + Number(record.totalCost || 0),
    0
  );

  const totalQuantity = fuelRecords.reduce(
    (total, record) => total + Number(record.quantity || 0),
    0
  );

  const averagePrice = totalQuantity > 0
    ? totalExpenses / totalQuantity
    : 0;

  return (
    <div className="form-page">
      <div className="form-container service-history-container">

        <Link to="/" className="back-link">
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <div className="form-heading">
          <Fuel size={35} />
          <h2>Fuel History</h2>
          <p>Track your vehicle fuel consumption and expenses.</p>
        </div>

        <div className="service-summary">
          <div>
            <IndianRupee />
            <p>Total Fuel Expenses</p>
            <h2>₹{totalExpenses.toLocaleString("en-IN")}</h2>
          </div>

          <div>
            <Droplets />
            <p>Total Fuel Quantity</p>
            <h2>{totalQuantity.toFixed(2)} L</h2>
          </div>

          <div>
            <Gauge />
            <p>Average Price per Unit</p>
            <h2>₹{averagePrice.toFixed(2)}</h2>
          </div>
        </div>

        <div className="history-heading">
          <h3>All Fuel Records</h3>
          <Link to="/add-fuel" className="primary-btn">
            <Plus size={17} /> Add Fuel
          </Link>
        </div>

        {loading ? (
          <p>Loading fuel records...</p>
        ) : fuelRecords.length === 0 ? (
          <div className="empty-state">
            <Fuel size={45} />
            <h3>No fuel records yet</h3>
            <p>Your refuelling history will appear here.</p>
          </div>
        ) : (
          <div className="service-list">
            {fuelRecords.map((record) => (
              <div className="service-card" key={record._id}>
                <div className="service-card-heading">
                  <Fuel size={22} />
                  <div>
                    <h3>{record.fuelType}</h3>
                    <p>
                      {record.vehicle
                        ? `${record.vehicle.vehicleName} ${record.vehicle.vehicleModel} · ${record.vehicle.registrationNumber}`
                        : "Vehicle information unavailable"}
                    </p>
                  </div>
                  <strong>
                    ₹{Number(record.totalCost).toLocaleString("en-IN")}
                  </strong>
                </div>

                <div className="service-details">
                  <p>
                    Date: {new Date(record.fuelDate).toLocaleDateString("en-IN")}
                  </p>

                  <p>Quantity: {record.quantity} L / units</p>

                  <p>
                    Price per unit: ₹{Number(record.pricePerUnit).toFixed(2)}
                  </p>

                  {record.odometer !== undefined && (
                    <p>Odometer: {record.odometer} KM</p>
                  )}

                  {record.fuelStation && (
                    <p>Fuel Station: {record.fuelStation}</p>
                  )}

                  {record.notes && (
                    <p>Notes: {record.notes}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default FuelHistory;
