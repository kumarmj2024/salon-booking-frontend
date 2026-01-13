import { useState } from "react";

export default function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [booked, setBooked] = useState(false);

  const services = [
    { id: 1, name: "Haircut", price: 500, duration: "30 min" },
    { id: 2, name: "Beard Trim", price: 300, duration: "20 min" },
    { id: 3, name: "Haircut + Beard", price: 700, duration: "45 min" }
  ];

  const times = ["10:00", "11:30", "13:00", "15:00", "16:30", "18:30"];

  const days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });

  const selectedDay = days[0];
  const selectedTime = times[0];

  if (booked) {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>✅ Booked</h1>
        <p style={styles.confirm}>
          Your appointment is confirmed
        </p>
        <p style={styles.details}>
          {selectedDay.toDateString()} · {selectedTime}
        </p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Salon Booking</h1>

      {services.map(service => (
        <div
          key={service.id}
          onClick={() => setSelectedService(service)}
          style={{
            ...styles.card,
            borderColor:
              selectedService?.id === service.id ? "#000" : "#ddd",
            backgroundColor:
              selectedService?.id === service.id ? "#f5f5f5" : "#fff"
          }}
        >
          <p style={styles.service}>{service.name}</p>
          <p style={styles.price}>
            ₹{service.price} · {service.duration}
          </p>
        </div>
      ))}

      <div style={styles.slot}>
        Next available:
        <br />
        <b>
          {selectedDay.toDateString()} · {selectedTime}
        </b>
      </div>

      <button
        disabled={!selectedService}
        onClick={() => setBooked(true)}
        style={{
          ...styles.button,
          opacity: selectedService ? 1 : 0.5
        }}
      >
        Book Appointment
      </button>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "20px",
    fontFamily: "sans-serif",
    maxWidth: "420px",
    margin: "0 auto"
  },
  title: {
    fontSize: "28px",
    marginBottom: "20px"
  },
  card: {
    border: "2px solid",
    padding: "16px",
    borderRadius: "10px",
    marginBottom: "12px",
    cursor: "pointer"
  },
  service: {
    fontSize: "18px",
    fontWeight: "bold"
  },
  price: {
    color: "#555"
  },
  slot: {
    marginTop: "10px",
    marginBottom: "20px",
    color: "#333"
  },
  button: {
    padding: "16px",
    fontSize: "16px",
    backgroundColor: "#000",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    width: "100%"
  },
  confirm: {
    fontSize: "18px",
    marginBottom: "10px"
  },
  details: {
    color: "#555"
  }
};
