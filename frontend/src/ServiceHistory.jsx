
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft, Wrench, CalendarDays,
  IndianRupee, CarFront, Plus
} from "lucide-react";

function ServiceHistory() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/services"
        );
        setServices(response.data.data);
      } catch (error) {
        console.error("Unable to fetch services:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const totalExpenses = services.reduce(
    (total, service) => total + Number(service.serviceCost || 0),
    0
  );

  return (
    <div className="form-page">
      <div className="form-container service-history-container">

        <Link to="/" className="back-link">
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <div className="form-heading">
          <Wrench size={35} />
          <h2>Service History</h2>
          <p>Track all your vehicle maintenance records.</p>
        </div>

        <div className="service-summary">
          <div>
            <IndianRupee />
            <p>Total Service Expenses</p>
            <h2>₹{totalExpenses.toLocaleString("en-IN")}</h2>
          </div>

          <div>
            <Wrench />
            <p>Total Services</p>
            <h2>{services.length}</h2>
          </div>
        </div>

        <div className="history-heading">
          <h3>All Service Records</h3>
          <Link to="/add-service" className="primary-btn">
            <Plus size={17} /> Add Service
          </Link>
        </div>

        {loading ? (
          <p>Loading service records...</p>
        ) : services.length === 0 ? (
          <div className="empty-state">
            <Wrench size={45} />
            <h3>No service records yet</h3>
            <p>Your maintenance history will appear here.</p>
          </div>
        ) : (
          <div className="service-list">
            {services.map((service) => (
              <div className="service-card" key={service._id}>
                <div className="service-card-heading">
                  <Wrench size={22} />
                  <div>
                    <h3>{service.serviceType}</h3>
                    <p>
                      {service.vehicle
                        ? `${service.vehicle.vehicleName} ${service.vehicle.vehicleModel} · ${service.vehicle.registrationNumber}`
                        : "Vehicle information unavailable"}
                    </p>
                  </div>
                  <strong>
                    ₹{Number(service.serviceCost).toLocaleString("en-IN")}
                  </strong>
                </div>

                <div className="service-details">
                  <p>
                    <CalendarDays size={16} />
                    Service: {new Date(service.serviceDate).toLocaleDateString("en-IN")}
                  </p>

                  {service.serviceCenter && (
                    <p>Service Center: {service.serviceCenter}</p>
                  )}

                  {service.description && (
                    <p>Description: {service.description}</p>
                  )}

                  {service.nextServiceDate && (
                    <p>
                      Next Service: {new Date(service.nextServiceDate).toLocaleDateString("en-IN")}
                    </p>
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

export default ServiceHistory;
