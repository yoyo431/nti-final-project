const mongoose = require('mongoose');

const orderStatus = [
    'Pending',
    'Preparing',
    'Shipped',
    'Delivered',
    'Rejected',
    'Cancelled by Admin',
    'Cancelled by User',
    'Refund'
];
const orderItemSchema = new mongoose.Schema({
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name: { type: String, required: true },
    qty: { type: Number, required: true },
    price: { type: Number, required: true }
}, { _id: false });
const orderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [orderItemSchema],
    addressId: { type: mongoose.Schema.Types.ObjectId, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    total: { type: Number, required: true },
    status: { type: String, enum: orderStatus, default: 'Pending' },
    isDeleted: { type: Boolean, default: false }
}, { timestamps: true });
const Order = mongoose.model('Order', orderSchema);
module.exports = { Order, orderStatus };
