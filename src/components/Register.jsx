import { useState } from "react";
import axios from "axios";
import { Link } from 'react-router-dom';

import "./Register.css";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await axios.post("http://localhost:5000/api/users/register", formData);
      setMessage("✅ Registered successfully!");
      setFormData({ username: "", email: "", password: "" });
    } catch (error) {
      setMessage(error.response?.data?.message || "❌ Registration failed.");
    }
  };

  return (
    <div className="register-container">
      <div className="left-panel">
        <div className="branding">
          <h1>Register</h1>
          <p>
            Create your account. It’s free and only takes a minute.
          </p>
         
        </div>
      </div>

      <div className="right-panel">
        <form onSubmit={handleSubmit} className="form-card">
          <h2>Register</h2>

          {message && (
            <p className={`message ${message.startsWith("✅") ? "success" : "error"}`}>
              {message}
            </p>
          )}

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />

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

        

          <button type="submit" className="signup-btn">SIGN UP</button>

          <p className="login-link">
            Already a member? <Link to="/login">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;



