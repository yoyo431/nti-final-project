const SocialLink = require('../models/social-link-model');

const getAllSocialLinks = async (req, res) => {
    try {
        const links = await SocialLink.find({ isDeleted: false });
        res.status(200).json({ message: 'social links fetched successfully', data: links });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const addSocialLink = async (req, res) => {
    try {
        const { name, url } = req.body;
        if (!name || !url) {
            return res.status(400).json({ message: 'name and url are required', data: null });
        }
        const link = await SocialLink.create({ name, url });
        res.status(201).json({ message: 'social link added successfully', data: link });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const updateSocialLink = async (req, res) => {
    try {
        const { name, url } = req.body;
        const link = await SocialLink.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { name, url },
            { new: true, runValidators: true }
        );
        if (!link) {
            return res.status(404).json({ message: 'social link not found', data: null });
        }
        res.status(200).json({ message: 'social link updated successfully', data: link });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const deleteSocialLink = async (req, res) => {
    try {
        const link = await SocialLink.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, { isDeleted: true });
        if (!link) {
            return res.status(404).json({ message: 'social link not found', data: null });
        }
        res.status(200).json({ message: 'social link deleted successfully', data: null });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
module.exports = { getAllSocialLinks, addSocialLink, updateSocialLink, deleteSocialLink };
