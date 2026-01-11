import React from "react";
export default function PredictPage() {
  //return <h2>Dự đoán</h2>;
  return (

  <div style={{ textAlign: "center", marginTop: "80px", marginLeft: "260px" }}>
    <p><iframe
      src="https://public.tableau.com/views/Ccthuctnhnhhngmnhnmhnh/Ccthuctnhnhhngmnhnht?:showVizHome=no&:embed=true"
      width="1250"
      height="644"
      style={{ border: "none", borderRadius: "8px" }}
      title="Đánh giá mô hình"
    ></iframe></p><br></br>
    <p><iframe
      src="https://public.tableau.com/views/PAPItiu/SosnhgiaPAPIvPAPItiu?:showVizHome=no&:embed=true"
      width="1250"
      height="644"
      style={{ border: "none", borderRadius: "8px" }}
    ></iframe></p>
  </div>
  );
}