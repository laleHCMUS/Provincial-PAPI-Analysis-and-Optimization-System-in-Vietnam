import React from "react";
import "../styles/Box.css";

export default function OverviewBox({ title, children }) {
  return (
    <div className="overview-box">
      <div className="overview-header">
        <span className="star">⭐</span> {title}
      </div>
      <div className="overview-content">
        {children}
      </div>
    </div>
  );
}