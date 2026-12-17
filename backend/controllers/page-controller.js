const Page = require('../models/page-model');

const getAllPages = async (req, res) => {
    try {
        const pages = await Page.find({ isDeleted: false }).select('title slug');
        res.status(200).json({ message: 'pages fetched successfully', data: pages });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getPageBySlug = async (req, res) => {
    try {
        const page = await Page.findOne({ slug: req.params.slug, isDeleted: false });
        if (!page) {
            return res.status(404).json({ message: 'page not found', data: null });
        }
        res.status(200).json({ message: 'page fetched successfully', data: page });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const updatePage = async (req, res) => {
    try {
        const { title, content } = req.body;
        const page = await Page.findOneAndUpdate(
            { slug: req.params.slug, isDeleted: false },
            { title, content },
            { new: true, runValidators: true }
        );
        if (!page) {
            return res.status(404).json({ message: 'page not found', data: null });
        }
        res.status(200).json({ message: 'page updated successfully', data: page });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
module.exports = { getAllPages, getPageBySlug, updatePage };
