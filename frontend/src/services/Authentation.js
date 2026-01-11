import axios from "axios";

const API_URL = "http://localhost:4000/api/users";

// Hàm login
export const login = async (cccd, password) => {
  const res = await axios.post(`${API_URL}/login`, { cccd, password });
  return res.data;
};
