const orderService = require('../services/orderService');
const cartService = require('../services/cartService');
const asyncHandler = require('../middlewares/asyncHandler'); 
const Order = require('../models/Order');
const Product = require('../models/Product'); // Đảm bảo đường dẫn này đúng với cấu trúc dự án của bạn

// @route POST /api/orders
exports.addOrderItems = asyncHandler(async (req, res) => {
    const { orderItems, shippingAddress, paymentMethod } = req.body;

    if (!orderItems || orderItems.length === 0) {
        return res.status(400).json({ success: false, message: 'Chưa chọn sản phẩm nào để thanh toán' });
    }

    // 1. Lấy danh sách ID sản phẩm để query DB
    const ids = orderItems.map(item => {
        // Logic tìm ID: ưu tiên .product._id (nếu là object), nếu không thì .product hoặc ._id
        return (item.product && item.product._id) ? item.product._id : (item.product || item._id);
    });

    // 2. Tìm sản phẩm trong DB (Dùng .lean() để lấy object thuần, truy xuất nhanh hơn)
    const dbProducts = await Product.find({ _id: { $in: ids } }).lean();

    console.log("--- DEBUG ORDER ---");
    console.log("IDs from FE:", ids);
    console.log("Products found in DB:", dbProducts.length);

    // 3. Ghép dữ liệu (Ưu tiên dữ liệu DB > Dữ liệu FE gửi lên)
    const finalOrderItems = orderItems.map(itemFromFE => {
        const productId = (itemFromFE.product && itemFromFE.product._id) ? itemFromFE.product._id : (itemFromFE.product || itemFromFE._id);
        
        // Tìm sản phẩm tương ứng trong kết quả DB
        const matchingProduct = dbProducts.find(p => p._id.toString() === productId.toString());

        if (matchingProduct) {
            // Log kiểm tra xem DB có trường ảnh nào
            console.log(`Product found: ${matchingProduct.name}`);
            console.log(`- DB ImageUrl: ${matchingProduct.imageUrl}`);
            console.log(`- DB Image: ${matchingProduct.image}`);
        } else {
            console.log(`!!! Product NOT found in DB for ID: ${productId}`);
        }

        // LOGIC QUAN TRỌNG: Lấy ảnh
        // Ưu tiên 1: matchingProduct.imageUrl (DB)
        // Ưu tiên 2: matchingProduct.image (DB - đề phòng đặt tên khác)
        // Ưu tiên 3: itemFromFE.image (FE gửi lên - đề phòng DB chưa cập nhật ảnh nhưng FE có)
        // Ưu tiên 4: itemFromFE.imageUrl (FE gửi lên)
        let finalImage = '';
        if (matchingProduct) {
            finalImage = matchingProduct.imageUrl || matchingProduct.image;
        }
        if (!finalImage) {
            finalImage = itemFromFE.image || itemFromFE.imageUrl || '';
        }

        return {
            product: productId,
            name: matchingProduct ? matchingProduct.name : itemFromFE.name,
            qty: itemFromFE.qty,
            image: finalImage, // Gán ảnh đã xử lý vào đây
            price: matchingProduct ? matchingProduct.price : itemFromFE.price 
        };
    });

    // 4. Tính tổng tiền (Dùng giá vừa chốt trong finalOrderItems)
    const totalPrice = finalOrderItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    // 5. Tạo đơn hàng
    const order = await orderService.createOrder({
        user: req.user._id,
        orderItems: finalOrderItems,
        shippingAddress,
        totalPrice,
        paymentMethod
    });

    // 6. Xóa giỏ hàng
    const selectedProductIds = finalOrderItems.map(item => item.product);
    await cartService.removeItemsFromCart(req.user._id, selectedProductIds);

    // 7. Tạo QR nếu cần
    let paymentInfo = null;
    if (order.paymentMethod === 'BankTransfer') {
        paymentInfo = {
            qrCodeUrl: orderService.generateVietQRUrl(order),
            transferCode: order.paymentDetails.transferCode
        };
    }

    res.status(201).json({ success: true, data: order, paymentInfo });
});

// ... (Giữ nguyên các hàm updateOrderToPaid, getOrderById, getMyOrders ở dưới)
exports.updateOrderToPaid = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);
    if (order) {
        order.isPaid = true;
        order.paidAt = Date.now();
        order.status = 'Processing';
        order.paymentDetails.bankTransactionId = req.body.bankTransactionId; 
        const updatedOrder = await order.save();
        res.json({ success: true, data: updatedOrder });
    } else {
        res.status(404).json({ success: false, message: 'Đơn hàng không tồn tại' });
    }
});

exports.getOrderById = asyncHandler(async (req, res) => {
    const order = await orderService.getOrderDetails(req.params.id);
    res.json({ success: true, data: order });
});

exports.getMyOrders = asyncHandler(async (req, res) => {
    const orders = await orderService.getUserOrders(req.user._id);
    res.json({ success: true, data: orders });
});