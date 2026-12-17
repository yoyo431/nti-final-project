const Faq = require('../models/faq-model');

const getAllFaqs = async (req, res) => {
    try {
        const faqs = await Faq.find({ isDeleted: false });
        res.status(200).json({ message: 'faqs fetched successfully', data: faqs });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const addFaq = async (req, res) => {
    try {
        const { question, answer } = req.body;
        if (!question) {
            return res.status(400).json({ message: 'question is required', data: null });
        }
        const faq = await Faq.create({ question, answer });
        res.status(201).json({ message: 'faq added successfully', data: faq });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const updateFaq = async (req, res) => {
    try {
        const { question, answer } = req.body;
        const faq = await Faq.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { question, answer },
            { new: true, runValidators: true }
        );
        if (!faq) {
            return res.status(404).json({ message: 'faq not found', data: null });
        }
        res.status(200).json({ message: 'faq updated successfully', data: faq });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const deleteFaq = async (req, res) => {
    try {
        const faq = await Faq.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, { isDeleted: true });
        if (!faq) {
            return res.status(404).json({ message: 'faq not found', data: null });
        }
        res.status(200).json({ message: 'faq deleted successfully', data: null });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
module.exports = { getAllFaqs, addFaq, updateFaq, deleteFaq };
