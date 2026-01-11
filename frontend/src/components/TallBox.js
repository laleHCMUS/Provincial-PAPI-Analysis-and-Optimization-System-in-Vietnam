import React from "react";
import "../styles/TallBox.css"; 

export default function TallBox({ title, children }) {
  return (
    <div className="tall-box">
      <div className="tall-header">
        <span className="star">⭐</span> {title}
      </div>
      <div className="tall-content">
        {children}
      </div>
    </div>
  );
}