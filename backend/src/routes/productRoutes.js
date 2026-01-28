// server/src/routes/productRoutes.js
const express = require('express');
const productController = require('../controllers/productController');
const { protect, authorize } = require('../middlewares/auth'); 

const router = express.Router();


router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.get('/:id/related', productController.getRelatedProducts);

router.route('/:id/reviews').post(protect, productController.createProductReview);

router.post('/', protect, authorize('admin'), productController.createProduct);
router.put('/:id', protect, authorize('admin'), productController.updateProduct);
router.delete('/:id', protect, authorize('admin'), productController.deleteProduct);

module.exports = router;