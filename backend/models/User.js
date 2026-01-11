const mongoose = require("mongoose");

// User sẽ có thông tin là CCCD(khóa chính, bắt buộc), mật khẩu(bắt buộc), vai trò(Leader/Normal nhưng mặc định là Normal).
const userSchema = new mongoose.Schema({
  cccd: {         
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {     
    type: String,
    enum: ["leader", "normal"],
    default: "normal",
  },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);