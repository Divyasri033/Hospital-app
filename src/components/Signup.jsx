// components/Signup.jsx

import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signup = () => {

  const [userType, setUserType] = useState("patient");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Patient state
  const [patientData, setPatientData] = useState({
    name: "",
    gender: "",
    city: "",
    phone: "",
    email: "",
    password: "",
  });

  // Doctor state (phone added)
  const [doctorData, setDoctorData] = useState({
    name: "",
    phone: "",
    specialization: "",
    work: "",
    email: "",
    password: "",
  });

  const handleSignup = async (role, data) => {

    setError("");

    try {

      const payload = { ...data, role };

      await axios.post("http://localhost:5000/api/signup", payload);

      navigate("/login");

    } catch (err) {

      setError(err.response?.data?.error || "Signup failed");

    }

  };

  const handlePatientChange = (e) => {
    setPatientData({ ...patientData, [e.target.name]: e.target.value });
  };

  const handleDoctorChange = (e) => {
    setDoctorData({ ...doctorData, [e.target.name]: e.target.value });
  };

  return (

    <div style={container}>

      <h2>Create Account</h2>
      <p style={{ textAlign: "center", color: "#666" }}>
        Join us as a patient or a doctor
      </p>

      <div style={toggleContainer}>

        <button
          style={userType === "patient" ? activeToggle : inactiveToggle}
          onClick={() => setUserType("patient")}
        >
          I am a Patient
        </button>

        <button
          style={userType === "doctor" ? activeToggle : inactiveToggle}
          onClick={() => setUserType("doctor")}
        >
          I am a Doctor
        </button>

      </div>

      {error && (
        <p style={{ color: "red", textAlign: "center" }}>{error}</p>
      )}

      {/* PATIENT FORM */}

      {userType === "patient" && (

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSignup("patient", patientData);
          }}
        >

          <input
            name="name"
            placeholder="Full Name"
            style={input}
            value={patientData.name}
            onChange={handlePatientChange}
            required
          />

          <select
            name="gender"
            style={input}
            value={patientData.gender}
            onChange={handlePatientChange}
            required
          >

            <option value="" disabled>
              Select Gender
            </option>

            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>

          </select>

          <input
            name="city"
            placeholder="City"
            style={input}
            value={patientData.city}
            onChange={handlePatientChange}
            required
          />

          <input
            name="phone"
            type="tel"
            placeholder="Phone Number"
            style={input}
            value={patientData.phone}
            onChange={handlePatientChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email ID"
            style={input}
            value={patientData.email}
            onChange={handlePatientChange}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            style={input}
            value={patientData.password}
            onChange={handlePatientChange}
            required
          />

          <button type="submit" style={button}>
            Create Account
          </button>

        </form>

      )}

      {/* DOCTOR FORM */}

      {userType === "doctor" && (

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSignup("doctor", doctorData);
          }}
        >

          <input
            name="name"
            placeholder="Full Name"
            style={input}
            value={doctorData.name}
            onChange={handleDoctorChange}
            required
          />

          <input
            name="phone"
            type="tel"
            placeholder="Phone Number"
            style={input}
            value={doctorData.phone}
            onChange={handleDoctorChange}
            required
          />

          <input
            name="specialization"
            placeholder="Specialization (e.g., Cardiology)"
            style={input}
            value={doctorData.specialization}
            onChange={handleDoctorChange}
            required
          />

          <input
            name="work"
            placeholder="Clinic / Hospital Name"
            style={input}
            value={doctorData.work}
            onChange={handleDoctorChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email ID"
            style={input}
            value={doctorData.email}
            onChange={handleDoctorChange}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            style={input}
            value={doctorData.password}
            onChange={handleDoctorChange}
            required
          />

          <button type="submit" style={button}>
            Create Account
          </button>

        </form>

      )}

    </div>

  );

};


// STYLES

const container = {
  maxWidth: "450px",
  margin: "50px auto",
  padding: "30px",
  background: "white",
  borderRadius: "12px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
};

const toggleContainer = {
  display: "flex",
  justifyContent: "center",
  marginBottom: "20px",
  borderRadius: "8px",
  overflow: "hidden",
  border: "1px solid #ddd",
};

const activeToggle = {
  flex: 1,
  padding: "10px",
  border: "none",
  background: "#0E7490",
  color: "white",
  cursor: "pointer",
};

const inactiveToggle = {
  flex: 1,
  padding: "10px",
  border: "none",
  background: "#f1f1f1",
  color: "#333",
  cursor: "pointer",
};

const input = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  boxSizing: "border-box",
};

const button = {
  width: "100%",
  marginTop: "20px",
  background: "#0E7490",
  color: "white",
  padding: "12px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
};

export default Signup;