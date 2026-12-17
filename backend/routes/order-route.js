const express = require('express');
const { verifyToken, isAdmin } = require('../middlewares/auth-middleware');
const {
    createOrder, getMyOrders, getMyOrderById, cancelMyOrder,
    getAllOrders, getOrderById, changeOrderStatus, getOrderStatusList
} = require('../controllers/order-controller');
const router = express.Router();
router.get('/admin/all', verifyToken, isAdmin, getAllOrders);
router.get('/admin/status-list', verifyToken, isAdmin, getOrderStatusList);
router.get('/admin/:id', verifyToken, isAdmin, getOrderById);
router.patch('/admin/:id/status', verifyToken, isAdmin, changeOrderStatus);
router.post('/', verifyToken, createOrder);
router.get('/', verifyToken, getMyOrders);
router.get('/:id', verifyToken, getMyOrderById);
router.patch('/:id/cancel', verifyToken, cancelMyOrder);
module.exports = router;
