const { Order, orderStatus } = require('../models/order-model');
const Cart = require('../models/cart-model');
const Product = require('../models/product-model');
const User = require('../models/user-model');

const returnedStatus = ['Rejected', 'Cancelled by Admin', 'Cancelled by User', 'Refund'];
const addItemsToStock = async (items) => {
    for (const item of items) {
        await Product.findByIdAndUpdate(item.product, { $inc: { stock: item.qty } });
    }
};
const takeItemsFromStock = async (items) => {
    for (const item of items) {
        const product = await Product.findById(item.product);
        if (!product || product.stock < item.qty) {
            return item.name;
        }
    }
    for (const item of items) {
        await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.qty } });
    }
    return null;
};
const createOrder = async (req, res) => {
    try {
        const { addressId } = req.body;
        const user = await User.findById(req.user._id);
        let address;
        if (addressId) {
            address = user.addresses.find((a) => a._id.toString() === addressId);
        } else {
            address = user.addresses.find((a) => a.isDefault);
        }
        if (!address) {
            return res.status(400).json({ message: 'please add an address first', data: null });
        }
        const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'your cart is empty', data: null });
        }
        const items = [];
        let total = 0;
        for (const cartItem of cart.items) {
            const product = cartItem.product;
            if (!product || product.isDeleted || !product.isAvailable) {
                return res.status(400).json({ message: 'some products are not available anymore, please check your cart', data: null });
            }
            items.push({ product: product._id, name: product.name, qty: cartItem.qty, price: product.price });
            total = total + product.price * cartItem.qty;
        }
        const outOfStockName = await takeItemsFromStock(items);
        if (outOfStockName) {
            return res.status(400).json({ message: `${outOfStockName} is out of stock or the quantity is not enough`, data: null });
        }
        const order = await Order.create({
            user: req.user._id,
            items,
            addressId: address._id,
            address: `${address.title} - ${address.city}, ${address.street} ${address.details}`.trim(),
            phone: req.body.phone || user.phone,
            total
        });
        cart.items = [];
        await cart.save();
        res.status(201).json({ message: 'order created successfully', data: order });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id, isDeleted: false }).sort({ createdAt: -1 });
        res.status(200).json({ message: 'orders fetched successfully', data: orders });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getMyOrderById = async (req, res) => {
    try {
        const order = await Order.findOne({ _id: req.params.id, user: req.user._id, isDeleted: false });
        if (!order) {
            return res.status(404).json({ message: 'order not found', data: null });
        }
        res.status(200).json({ message: 'order fetched successfully', data: order });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const cancelMyOrder = async (req, res) => {
    try {
        const order = await Order.findOne({ _id: req.params.id, user: req.user._id, isDeleted: false });
        if (!order) {
            return res.status(404).json({ message: 'order not found', data: null });
        }
        if (order.status !== 'Pending') {
            return res.status(400).json({ message: 'you can only cancel a pending order', data: null });
        }
        order.status = 'Cancelled by User';
        await order.save();
        await addItemsToStock(order.items);
        res.status(200).json({ message: 'order cancelled successfully', data: order });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getAllOrders = async (req, res) => {
    try {
        const filter = { isDeleted: false };
        if (req.query.status) {
            filter.status = req.query.status;
        }
        const orders = await Order.find(filter).populate('user', 'name email phone').sort({ createdAt: -1 });
        res.status(200).json({ message: 'orders fetched successfully', data: orders });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getOrderById = async (req, res) => {
    try {
        const order = await Order.findOne({ _id: req.params.id, isDeleted: false }).populate('user', 'name email phone');
        if (!order) {
            return res.status(404).json({ message: 'order not found', data: null });
        }
        res.status(200).json({ message: 'order fetched successfully', data: order });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const changeOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        if (!orderStatus.includes(status)) {
            return res.status(400).json({ message: 'invalid status', data: orderStatus });
        }
        const order = await Order.findOne({ _id: req.params.id, isDeleted: false });
        if (!order) {
            return res.status(404).json({ message: 'order not found', data: null });
        }
        const wasReturned = returnedStatus.includes(order.status);
        const willBeReturned = returnedStatus.includes(status);
        if (!wasReturned && willBeReturned) {
            await addItemsToStock(order.items);
        } else if (wasReturned && !willBeReturned) {
            const outOfStockName = await takeItemsFromStock(order.items);
            if (outOfStockName) {
                return res.status(400).json({ message: `${outOfStockName} quantity is not enough`, data: null });
            }
        }
        order.status = status;
        await order.save();
        res.status(200).json({ message: 'order status updated successfully', data: order });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getOrderStatusList = (req, res) => {
    res.status(200).json({ message: 'order status list', data: orderStatus });
};
module.exports = {
    createOrder,
    getMyOrders,
    getMyOrderById,
    cancelMyOrder,
    getAllOrders,
    getOrderById,
    changeOrderStatus,
    getOrderStatusList
};
