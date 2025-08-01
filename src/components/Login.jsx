import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

   try {
        const res = await axios.post("http://localhost:5000/api/users/login", formData);

        // Extract the token from the response data
        const { token } = res.data; 

        // Store the token directly
        localStorage.setItem("token", token); // <-- Store the token directly

        // Also store the user info if needed
        localStorage.setItem("userInfo", JSON.stringify(res.data));

        setMessage("✅ Login successful!");
        setTimeout(() => navigate("/"), 1000);
    } catch (error) {
        setMessage("❌ Invalid email or password.");
    }
  };

  return (
    <div className="register-container">
      <div className="left-panel">
        <div className="branding">
          <h1>Login</h1>
          <p>Welcome back! Please login to your account.</p>
        </div>
      </div>

      <div className="right-panel">
        <form onSubmit={handleSubmit} className="form-card">
          <h2>Login</h2>

          {message && (
            <p className={`message ${message.startsWith("✅") ? "success" : "error"}`}>
              {message}
            </p>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="signup-btn">LOGIN</button>

          <p className="login-link">
            Don’t have an account? <Link to="/register">Register</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;


