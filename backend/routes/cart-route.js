const express = require('express');
const { verifyToken } = require('../middlewares/auth-middleware');
const {
    getMyCart, addToCart, updateCartItem, removeCartItem, mergeCart, checkGuestCart
} = require('../controllers/cart-controller');
const router = express.Router();
router.post('/check', checkGuestCart);
router.get('/', verifyToken, getMyCart);
router.post('/', verifyToken, addToCart);
router.post('/merge', verifyToken, mergeCart);
router.put('/:productId', verifyToken, updateCartItem);
router.delete('/:productId', verifyToken, removeCartItem);
module.exports = router;
