import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Sidebar.css";

export default function Sidebar({ role, basePath }) {
  const [openPapi, setOpenPapi] = useState(false);

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <span className="star">⭐</span>
        <h3>Mục lục</h3>
      </div>
      <ul className="menu">
        <li><Link to={`${basePath}/info`}>🏛️ Thông tin Chính phủ số</Link></li>

        {/* Chỉ số PAPI có submenu */}
        <li>
          <button
            className="menu-toggle"
            onClick={() => setOpenPapi(!openPapi)}
          >
            ☰ Thông tin chỉ số PAPI {openPapi ? "▲" : "▼"}
          </button>
          {openPapi && (
            <ul className="submenu">
              <li><Link to={`${basePath}/papi/overview`}>Chỉ số chung</Link></li>
              <li><Link to={`${basePath}/papi/quality`}>Chỉ số chất lượng</Link></li>
              <li><Link to={`${basePath}/papi/policy`}>Thông tin chính sách</Link></li>
              <li><Link to={`${basePath}/papi/utilities`}>Điện, nước, quy hoạch</Link></li>
            </ul>
          )}
        </li>

        {/* Leader only */}
        {role === "leader" && (
          <>
            <li><Link to={`${basePath}/cluster`}>🌐 Phân nhóm</Link></li>
            <li><Link to={`${basePath}/predict`}>📈 Đánh giá mô hình</Link></li>
          </>
        )}
      </ul>
    </div>
  );
}