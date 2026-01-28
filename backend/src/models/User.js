// // models/User.js
// const mongoose = require("mongoose");
// const bcrypt = require("bcryptjs");

// const userSchema = new mongoose.Schema({
//   name: { type: String, required: [true, 'Tên người dùng là bắt buộc'], trim: true },
//   email: { type: String, required: [true, 'Email là bắt buộc'], unique: true },
//   password: { type: String, required: [true, 'Mật khẩu là bắt buộc'], minlength: 6, select: false },
//   role: { type: String, enum: ['user', 'admin'], default: 'user' },
//   language: { type: String, default: "en" },
  
//   gender: { type: String, enum: ["Nam", "Nữ", "Khác"], default: "Nam" },
//   birthday: { type: String },
//   avatar: { type: String },

//   address: {
//     street: { type: String },
//     city: { type: String },
//     phone: { type: String }, 
//   },

//   // Verification + reset
//   isVerified: { type: Boolean, default: false },
//   verificationCode: { type: String },
//   verificationCodeExpires: { type: Date },

//   resetPasswordCode: { type: String },
//   resetPasswordExpires: { type: Date },

//   createdAt: { type: Date, default: Date.now },
//   updatedAt: { type: Date, default: Date.now }
// });

// // Hash password before save (if modified)
// userSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) return next();
//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);
//   next();
// });

// // Update updatedAt before save
// userSchema.pre("save", function(next) {
//   this.updatedAt = Date.now();
//   next();
// });

// // Compare password helper
// userSchema.methods.matchPassword = async function (enteredPassword) {
//   return await bcrypt.compare(enteredPassword, this.password);
// };

// // Generate username từ email nếu chưa có
// userSchema.pre("save", function(next) {
//   if (!this.username && this.email) {
//     this.username = this.email.split('@')[0] + Math.floor(Math.random() * 1000);
//   }
//   if (!this.name) {
//     this.name = this.fullName;
//   }
//   next();
// });

// const User = mongoose.model("User", userSchema);
// module.exports = User;

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Tên người dùng là bắt buộc'], trim: true },
  email: { type: String, required: [true, 'Email là bắt buộc'], unique: true },
  password: { type: String, required: [true, 'Mật khẩu là bắt buộc'], minlength: 6, select: false },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  language: { type: String, default: "en" },
  gender: { type: String, enum: ["Nam", "Nữ", "Khác"], default: "Nam" },
  birthday: { type: String },
  avatar: { type: String },
  address: {
    street: { type: String },
    city: { type: String },
    phone: { type: String }, 
  },
  // Verification + reset
  isVerified: { type: Boolean, default: false },
  verificationCode: { type: String },
  verificationCodeExpires: { type: Date },
  resetPasswordCode: { type: String },
  resetPasswordExpires: { type: Date },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// --- HOOK 1: MÃ HÓA PASSWORD ---
userSchema.pre("save", async function (next) {
  // LOG 1: Kiểm tra xem hook này có chạy không
  console.log(`[User Model] Pre-save hook triggered cho user: ${this.email}`);

  if (!this.isModified("password")) {
    console.log("[User Model] Password không đổi, bỏ qua hash.");
    return next();
  }

  try {
    console.log(`[User Model] Đang mã hóa mật khẩu: ${this.password}`); // In mật khẩu gốc (chỉ để debug)
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    console.log(`[User Model] Mật khẩu sau khi hash: ${this.password}`);
    next();
  } catch (error) {
    return next(error);
  }
});

// --- HOOK 2: UPDATE NGÀY GIỜ ---
userSchema.pre("save", function(next) {
  this.updatedAt = Date.now();
  next();
});

// --- HOOK 3: TẠO USERNAME TỰ ĐỘNG ---
userSchema.pre("save", function(next) {
  if (!this.username && this.email) {
    this.username = this.email.split('@')[0] + Math.floor(Math.random() * 1000);
  }
  // Logic cũ của bạn: Gán name = fullName nếu thiếu name
  // Lưu ý: Nếu Schema không có trường fullName thì this.fullName sẽ là undefined
  if (!this.name && this.fullName) {
    this.name = this.fullName;
  }
  next();
});

userSchema.methods.getSignedJwtToken = function() {
  return jwt.sign({ id: this._id, role: this.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
};

// --- HÀM SO SÁNH PASSWORD ---
userSchema.methods.matchPassword = async function (enteredPassword) {
  console.log("------------------------------------------------");
  console.log(`[User Model] Đang so sánh mật khẩu...`);
  console.log(`[User Model] Mật khẩu nhập vào: ${enteredPassword}`);
  console.log(`[User Model] Hash trong DB:     ${this.password}`);
  
  const isMatch = await bcrypt.compare(enteredPassword, this.password);
  console.log(`[User Model] Kết quả so khớp:   ${isMatch}`);
  console.log("------------------------------------------------");
  
  return isMatch;
};

const User = mongoose.model("User", userSchema);
module.exports = User;