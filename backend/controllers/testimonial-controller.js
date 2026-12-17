const Testimonial = require('../models/testimonial-model');
const User = require('../models/user-model');

const getAcceptedTestimonials = async (req, res) => {
    try {
        const filter = { isDeleted: false, status: 'Accepted' };
        if (req.query.product) {
            filter.product = req.query.product;
        }
        const testimonials = await Testimonial.find(filter).select('-user').sort({ createdAt: -1 });
        res.status(200).json({ message: 'testimonials fetched successfully', data: testimonials });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const addTestimonial = async (req, res) => {
    try {
        const { rank, message, product } = req.body;
        if (!rank || !message) {
            return res.status(400).json({ message: 'rank and message are required', data: null });
        }
        const user = await User.findById(req.user._id);
        let productId = null;
        if (product) {
            productId = product;
        }
        const testimonial = await Testimonial.create({
            user: user._id,
            name: user.name,
            product: productId,
            rank,
            message
        });
        res.status(201).json({ message: 'thank you, your review will appear after admin approval', data: testimonial });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getAllTestimonials = async (req, res) => {
    try {
        const filter = { isDeleted: false };
        if (req.query.status) {
            filter.status = req.query.status;
        }
        const testimonials = await Testimonial.find(filter).populate('product', 'name slug').sort({ createdAt: -1 });
        res.status(200).json({ message: 'testimonials fetched successfully', data: testimonials });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const changeTestimonialStatus = async (req, res) => {
    try {
        const { status } = req.body;
        if (status !== 'Pending' && status !== 'Accepted' && status !== 'Rejected') {
            return res.status(400).json({ message: 'invalid status', data: null });
        }
        const testimonial = await Testimonial.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { status },
            { new: true }
        );
        if (!testimonial) {
            return res.status(404).json({ message: 'testimonial not found', data: null });
        }
        res.status(200).json({ message: 'testimonial status updated successfully', data: testimonial });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const deleteTestimonial = async (req, res) => {
    try {
        const testimonial = await Testimonial.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { isDeleted: true }
        );
        if (!testimonial) {
            return res.status(404).json({ message: 'testimonial not found', data: null });
        }
        res.status(200).json({ message: 'testimonial deleted successfully', data: null });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
module.exports = {
    getAcceptedTestimonials,
    addTestimonial,
    getAllTestimonials,
    changeTestimonialStatus,
    deleteTestimonial
};
