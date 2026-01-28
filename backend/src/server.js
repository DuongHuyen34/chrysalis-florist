// server/src/server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
// Import hàm kết nối database
const connectDB = require('./config/db');

// Tải các biến môi trường từ file .env
dotenv.config(); 

// --- CẤU HÌNH CƠ SỞ DỮ LIỆU ---
connectDB();

const app = express();
const PUBLIC_PATH = path.join(__dirname, '..', 'public');
console.log('Phục vụ tài nguyên tĩnh từ:', PUBLIC_PATH);

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true // Cho phép nhận cookie/token
}));

app.use('/3d_models', express.static(path.join(__dirname, '../public/3d_models')));
app.use('/images', express.static(path.join(__dirname, '../public/images')));
app.use('/uploads', express.static(path.join(process.cwd(), '../public/uploads')));
// --- MIDDLEWARE CƠ BẢN ---
app.use(express.json()); 
app.use(express.static(PUBLIC_PATH));
app.use(express.static(path.join(__dirname, 'public')));
// --- IMPORTS CÁC ROUTES MỚI ---
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes'); 
const orderRoutes = require('./routes/orderRoutes');
const cartRoutes = require('./routes/cartRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const userRoutes = require('./routes/userRoutes');
const logRoutes = require('./routes/logRoutes');
// ---------------------------------

// --- GẮN ROUTES ---
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes); 
app.use('/api/orders', orderRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/categories', categoryRoutes);

app.use('/api/user', userRoutes);

app.use('/api/logs', logRoutes);

// Route cơ bản để kiểm tra server
app.get('/', (req, res) => {
    res.send('Flower E-Commerce API is running...');
});

// --- BẬT ERROR HANDLER ---
const errorHandler = require('./middlewares/errorHandler');
app.use(errorHandler);

// --- KHỞI ĐỘNG SERVER ---
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`[Server] Đang chạy trên cổng ${PORT}. Môi trường: Development.`));