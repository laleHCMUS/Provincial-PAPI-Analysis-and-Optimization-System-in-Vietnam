import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import TitleBanner from "../components/Title";
import OverviewBox from "../components/Box";
import TallBox from "../components/TallBox"
import ImageBox from "../components/ImageBox";
import { Outlet, useLocation } from "react-router-dom";

export default function NormalDashboard() {
  const location = useLocation();
  const isIndex = location.pathname === "/normal-dashboard";

  return (
    <div className="dashboard">
      <Sidebar role="normal" basePath="/normal-dashboard" />
      <div className="dashboard-content">
        <Header basePath="/normal-dashboard" />

        {isIndex && (
          <>
            <TitleBanner />
            <OverviewBox title="TỔNG QUAN">
              Cải cách hành chính và dịch vụ công luôn là vấn đề được <b>ĐẢNG, NHÀ NƯỚC</b> đặc biệt quan tâm, trong đó chỉ số PAPI là chỉ số đánh giá <b>mức độ hiệu quả trong việc quản trị và hành chính công tại Việt Nam</b>. Hệ thống hỗ trợ phân tích chỉ số PAPI là hệ thống dùng để <b><u>trực quan, phân tích và đánh giá các đặc trưng tiêu biểu tác động đến chỉ số PAPI</u></b> với mục tiêu trở thành công cụ khoa học đắc lực trong việc nghiên cứu và đánh giá tác động của các chính sách hành chính công trong tương lai. 
            </OverviewBox>
              <TallBox title="MỤC TIÊU">
                <ul>
                  <li>Nâng cao khả năng <b>tiếp cận và sử dụng</b> dữ liệu PAPI</li>
                  <li>Thích ứng với <b>chính sách sáp nhập</b> tỉnh, thành phố năm 2025</li>
                  <li><b>Ứng dụng mô hình học máy</b> để nâng cao năng lực phân tích và tối ưu hóa các chỉ số</li>
                  <li>Tích hợp và phổ biến kết quả thông qua nền tảng số</li>
                </ul>
              </TallBox>
            <TallBox title="ĐIỂM NỔI BẬT">
              <ul>
                <li>Chuẩn hoá dữ liệu tỉnh thành <b>sau sáp nhập</b></li>
                <li>Cho phép người dùng <b>lựa chọn năm, tỉnh</b> và <b>chỉ số quan tâm</b></li>
                <li>Hệ thống <b>đề xuất cải thiện các chỉ số</b> để tối ưu hóa PAPI cho các năm </li>
                <li><b>Phân hoạch các tỉnh thành</b> có nét tương đồng trong PAPI</li>
              </ul>
            </TallBox>
            <ImageBox
              title="SƠ ĐỒ KHỐI"
              image="/Flow.jpg" 
            />
          </>
        )}

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}