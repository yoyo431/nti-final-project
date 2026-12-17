const { Order } = require('../models/order-model');
const notSoldStatus = ['Rejected', 'Cancelled by Admin', 'Cancelled by User', 'Refund'];

const getSalesReport = async (req, res) => {
    try {
        const { from, to } = req.query;
        if (!from || !to) {
            return res.status(400).json({ message: 'from and to dates are required', data: null });
        }
        const fromDate = new Date(from);
        const toDate = new Date(to);
        toDate.setHours(23, 59, 59, 999);
        const orders = await Order.find({
            isDeleted: false,
            status: { $nin: notSoldStatus },
            createdAt: { $gte: fromDate, $lte: toDate }
        });
        let totalSales = 0;
        let totalItems = 0;
        const products = [];
        for (const order of orders) {
            for (const item of order.items) {
                const itemTotal = item.price * item.qty;
                totalSales = totalSales + itemTotal;
                totalItems = totalItems + item.qty;
                let product = products.find((p) => p.product.toString() === item.product.toString());
                if (!product) {
                    product = { product: item.product, name: item.name, qty: 0, total: 0 };
                    products.push(product);
                }
                product.qty = product.qty + item.qty;
                product.total = product.total + itemTotal;
            }
        }
        products.sort((a, b) => b.total - a.total);
        const data = {
            from: fromDate,
            to: toDate,
            ordersCount: orders.length,
            totalItems,
            totalSales,
            products: products
        };
        res.status(200).json({ message: 'sales report fetched successfully', data });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
module.exports = { getSalesReport };
