// PatientDashboard.jsx

import { useState } from "react"; // No longer need useEffect
import axios from "axios";
import { useNavigate } from "react-router-dom";

// Create an axios instance
const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const PatientDashboard = () => {
  // We no longer need to fetch a list of doctors for the dropdown
  const [formData, setFormData] = useState({
    city: "",
    specialization: "",
    date: "",
    concern: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // A hardcoded list of specializations for the dropdown
  const specializations = [
    "Cardiology",
    "Dermatology",
    "Neurology",
    "Pediatrics",
    "Orthopedics",
    "General",
    "Other"
  ];

  const handleAppointment = async (e) => {
    e.preventDefault();
    setError("");

    // Updated validation for the new required fields
    if (!formData.city || !formData.date || !formData.concern) {
      setError("Please fill in all required fields: City, Date & Time, and Concern.");
      return;
    }

    try {
      // The payload now sends the new form data
      const res = await api.post("/bookAppointment", formData);

      if (res.status === 201) {
        alert("Appointment booked successfully!");
        navigate("/patient");
      }
    } catch (err) {
      setError(err.response?.data?.error || "Failed to book appointment.");
    }
  };

  return (
    <div style={container}>
      <h2>Book a New Appointment</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleAppointment}>
        {/* City Input */}
        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
          style={input}
          required
        />

        {/* Specialization Dropdown */}
        <select
          name="specialization"
          value={formData.specialization}
          onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
          style={input}
        >
          <option value="" disabled>Select a Specialization (Optional)</option>
          {specializations.map((spec) => (
            <option key={spec} value={spec}>
              {spec}
            </option>
          ))}
        </select>

        {/* Date and Time Input */}
        <input
          type="datetime-local"
          name="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          style={input}
          required
        />

        {/* Concern Textarea */}
        <textarea
          name="concern"
          placeholder="Describe your concern..."
          value={formData.concern}
          onChange={(e) => setFormData({ ...formData, concern: e.target.value })}
          style={textarea}
          required
        />

        <button type="submit" style={button}>
          Book Appointment
        </button>
      </form>
    </div>
  );
};

// Your existing styles
const container = {
  maxWidth: "500px",
  margin: "50px auto",
  padding: "30px",
  background: "white",
  borderRadius: "12px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
};

const input = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  boxSizing: "border-box", // Ensures padding doesn't affect width
};

// Add a style for the textarea
const textarea = {
  ...input, // Inherit all styles from input
  minHeight: "100px", // Give it a default height
  resize: "vertical", // Allow vertical resizing
};

const button = {
  marginTop: "15px",
  background: "#0E7490",
  color: "white",
  padding: "10px 20px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  width: "100%",
};

export default PatientDashboard;