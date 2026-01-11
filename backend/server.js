const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Kết nối MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error("MongoDB connection error:", err));

// Test route
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend MERN đang chạy!" });
});

const userRoutes = require("./routes/users");
app.use("/api/users", userRoutes);

// Start server
const PORT = process.env.PORT || 4000;

app.listen(PORT,"0.0.0.0", () => {
  console.log(`Server chạy trên port ${PORT}`);
  console.log(`Backend URL: http://localhost:${PORT}`);
});