const { Order } = require('../models/order-model');
const Testimonial = require('../models/testimonial-model');
const Message = require('../models/message-model');

const getDashboardData = async (req, res) => {
    try {
        const pendingOrders = await Order.find({ status: 'Pending', isDeleted: false })
            .populate('user', 'name email')
            .sort({ createdAt: -1 });
        const pendingTestimonials = await Testimonial.find({ status: 'Pending', isDeleted: false }).sort({ createdAt: -1 });
        const unseenMessages = await Message.find({ isSeen: false, isDeleted: false }).sort({ createdAt: -1 });
        const data = {
            pendingOrdersCount: pendingOrders.length,
            pendingTestimonialsCount: pendingTestimonials.length,
            unseenMessagesCount: unseenMessages.length,
            pendingOrders,
            pendingTestimonials,
            unseenMessages
        };
        res.status(200).json({ message: 'dashboard data fetched successfully', data });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
module.exports = { getDashboardData };
