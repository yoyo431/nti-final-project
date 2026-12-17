const express = require('express');
const { verifyToken, isAdmin } = require('../middlewares/auth-middleware');
const upload = require('../middlewares/upload-middleware');
const {
    getAllProducts, getNewArrivals, getBestSellers, getProductBySlug, getRelatedProducts,
    getAllProductsForAdmin, addProduct, updateProduct, deleteProduct
} = require('../controllers/product-controller');
const router = express.Router();
router.get('/', getAllProducts);
router.get('/new-arrivals', getNewArrivals);
router.get('/best-sellers', getBestSellers);
router.get('/related/:slug', getRelatedProducts);
router.get('/admin/all', verifyToken, isAdmin, getAllProductsForAdmin);
router.post('/', verifyToken, isAdmin, upload.single('img'), addProduct);
router.put('/:id', verifyToken, isAdmin, upload.single('img'), updateProduct);
router.delete('/:id', verifyToken, isAdmin, deleteProduct);
router.get('/:slug', getProductBySlug);
module.exports = router;
