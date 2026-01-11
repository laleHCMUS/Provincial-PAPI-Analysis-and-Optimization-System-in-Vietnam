import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

export default function LoginPage() {
  const [formData, setFormData] = useState({ cccd: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/api/users/login", formData);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);

      if (res.data.user.role === "leader") {
        navigate("/leader-dashboard");
      } else {
        navigate("/normal-dashboard");
      }
    // } catch (err) {
    //   alert(err.response?.data?.message || "Đăng nhập thất bại");
    // }
      } catch (err) {
    console.error("Login error:", err.response || err.message);
    alert(err.response?.data?.message || "Đăng nhập thất bại");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <h2 className="login-title">Đăng nhập Dashboard</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="cccd"
            placeholder="🪪 Số định danh cá nhân"
            value={formData.cccd}
            onChange={handleChange}
            required
            className="login-input"
          />
          <input
            type="password"
            name="password"
            placeholder="🔒Mật khẩu"
            value={formData.password}
            onChange={handleChange}
            required
            className="login-input"
          />
          {/* Đảm bảo chỉ có class login-button */}
          <button type="submit" className="login-button">
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  );
}