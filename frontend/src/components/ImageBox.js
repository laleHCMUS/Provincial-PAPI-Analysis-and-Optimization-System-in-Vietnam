import React from "react";
import "../styles/ImageBox.css";

export default function ImageBox({ title, image, children }) {
  return (
    <div className="image-box">
      {title && (
        <div className="image-header">
          <span className="star">⭐</span> {title}
        </div>
      )}
      <div className={`image-content ${!children ? "no-text" : ""}`}>
        {image && <img src={image} alt={title || "Image"} className="image-box-img" />}
        {children && <div className="image-box-text">{children}</div>}
      </div>
    </div>
  );
}