import React from "react";

export default function PapiQualityPage() {
  return (
    <div style={{ textAlign: "center", marginTop: "80px", marginLeft: "260px" }}>
      <iframe
        src="https://public.tableau.com/views/PAPIchschtlng/Ccchschtlngdchv?:showVizHome=no&:embed=true"
        width="1250"
        height="644"
        frameBorder="0"
        style={{ border: "none", borderRadius: "8px" }}
        title="Thông tin Chính phủ số"
      ></iframe>
    </div>
  );
}