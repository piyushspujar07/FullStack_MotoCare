
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft, Bell, CalendarDays,
  AlertTriangle, CheckCircle, Plus
} from "lucide-react";

function Reminders() {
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
        console.error("Unable to fetch reminders:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const reminders = services
    .filter((service) => service.nextServiceDate)
    .map((service) => {
      const dueDate = new Date(service.nextServiceDate);
      dueDate.setHours(0, 0, 0, 0);

      const daysLeft = Math.ceil(
        (dueDate - today) / (1000 * 60 * 60 * 24)
      );

      return { ...service, dueDate, daysLeft };
    })
    .sort((a, b) => a.dueDate - b.dueDate);

  const overdue = reminders.filter(
    (item) => item.daysLeft < 0
  );

  const upcoming = reminders.filter(
    (item) => item.daysLeft >= 0
  );

  return (
    <div className="form-page">
      <div className="form-container service-history-container">

        <Link to="/" className="back-link">
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <div className="form-heading">
          <Bell size={35} />
          <h2>Service Reminders</h2>
          <p>Keep track of upcoming and overdue maintenance.</p>
        </div>

        <div className="service-summary">
          <div>
            <AlertTriangle />
            <p>Overdue Services</p>
            <h2>{overdue.length}</h2>
          </div>

          <div>
            <CalendarDays />
            <p>Upcoming Services</p>
            <h2>{upcoming.length}</h2>
          </div>
        </div>

        {loading ? (
          <p>Loading reminders...</p>
        ) : reminders.length === 0 ? (
          <div className="empty-state">
            <Bell size={45} />
            <h3>No reminders available</h3>
            <p>
              Add a service record with a next service date
              to create a reminder.
            </p>
            <Link to="/add-service" className="primary-btn">
              <Plus size={17} /> Add Service Record
            </Link>
          </div>
        ) : (
          <>
            <div className="history-heading">
              <h3>Overdue Services</h3>
            </div>

            {overdue.length === 0 ? (
              <p>No overdue services. Great job!</p>
            ) : (
              <div className="service-list">
                {overdue.map((item) => (
                  <div className="service-card" key={item._id}>
                    <div className="service-card-heading">
                      <AlertTriangle color="red" />
                      <div>
                        <h3>{item.serviceType}</h3>
                        <p>
                          {item.vehicle?.vehicleName || "Vehicle"}{" "}
                          {item.vehicle?.vehicleModel || ""}
                        </p>
                      </div>
                      <strong>{Math.abs(item.daysLeft)} days overdue</strong>
                    </div>

                    <div className="service-details">
                      <p>
                        Due date: {item.dueDate.toLocaleDateString("en-IN")}
                      </p>
                      <p>
                        Registration: {item.vehicle?.registrationNumber || "N/A"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="history-heading">
              <h3>Upcoming Services</h3>
            </div>

            {upcoming.length === 0 ? (
              <p>No upcoming services.</p>
            ) : (
              <div className="service-list">
                {upcoming.map((item) => (
                  <div className="service-card" key={item._id}>
                    <div className="service-card-heading">
                      <CalendarDays />
                      <div>
                        <h3>{item.serviceType}</h3>
                        <p>
                          {item.vehicle?.vehicleName || "Vehicle"}{" "}
                          {item.vehicle?.vehicleModel || ""}
                        </p>
                      </div>
                      <strong>
                        {item.daysLeft === 0
                          ? "Due today"
                          : `In ${item.daysLeft} days`}
                      </strong>
                    </div>

                    <div className="service-details">
                      <p>
                        Due date: {item.dueDate.toLocaleDateString("en-IN")}
                      </p>
                      <p>
                        Registration: {item.vehicle?.registrationNumber || "N/A"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
}

export default Reminders;
