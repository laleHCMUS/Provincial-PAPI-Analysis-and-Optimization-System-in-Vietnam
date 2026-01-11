import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/Header.css";

export default function Header({ basePath }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  const goHome = () => {
    navigate(basePath);
  };

  // Map route -> title
  const titles = {
    info: "Thông tin Chính phủ số",
    "papi/overview": "Chỉ số chung",
    "papi/quality": "Chỉ số chất lượng",
    "papi/policy": "Thông tin chính sách",
    "papi/utilities": "Điện, nước, quy hoạch",
    cluster: "Các tỉnh có nét tương đồng",
    predict: "Đánh giá mô hình"
  };

  const getTitle = () => {
    const path = location.pathname.replace(basePath, "").slice(1); // lấy đoạn sau basePath
    return titles[path] || "Trang chủ Dashboard";
  };

  return (
    <div className="header">
      <div className="header-left">
        <button className="home-btn" onClick={goHome}>
          <img src="/home01.png" alt="Home" className="home-icon" />
        </button>
        <h2>{getTitle()}</h2>
      </div>
      <div className="header-user">
        <img src="/user01.png" alt="User Avatar" className="user-avatar" />
        <button className="logout-btn" onClick={handleLogout}>
          Đăng xuất
        </button>
      </div>
    </div>
  );
}