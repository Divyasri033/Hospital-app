// components/Login.jsx

import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    identifier: "", // Can be either email or phone
    password: "",
  });
  
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); // Prevent form from refreshing the page
    setError("");

    try {
      // The payload now sends 'identifier' instead of 'email'
      const res = await axios.post("http://localhost:5000/api/login", formData);

      // Destructure the token and the user object from the response
      const { token, user } = res.data;

      // Save the token to localStorage
      localStorage.setItem("authToken", token);
      localStorage.setItem("loggedUser", JSON.stringify(user));

      // Navigate based on the role returned from the server
      if (user.role === "doctor") {
        navigate("/doctor");
      } else {
        navigate("/patient");
      }

    } catch (err) {
      // Display a more specific error message from the backend if available
      setError(err.response?.data?.message || "Login failed. Please check your credentials.");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={container}>
      <h2>Login</h2>
      <p style={{ textAlign: "center", color: "#666" }}>Welcome back! Please login to continue.</p>

      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

      <form onSubmit={handleLogin}>
        {/* Single input for either Email or Phone Number */}
        <input
          name="identifier"
          type="text" // Use type="text" to accept both email and phone formats
          placeholder="Email or Phone Number"
          style={input}
          value={formData.identifier}
          onChange={handleChange}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          style={input}
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit" style={button}>
          Login
        </button>
      </form>
    </div>
  );
};

// --- STYLES ---
const container = {
  maxWidth: "400px",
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
  boxSizing: "border-box",
};

const button = {
  width: "100%",
  marginTop: "15px",
  background: "#0E7490",
  color: "white",
  padding: "12px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
};

export default Login;