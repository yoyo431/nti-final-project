const Message = require('../models/message-model');

const sendMessage = async (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body;
        if (!name || !email || !message) {
            return res.status(400).json({ message: 'name, email and message are required', data: null });
        }
        const newMessage = await Message.create({ name, email, phone, subject, message });
        res.status(201).json({ message: 'message sent successfully', data: newMessage });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getAllMessages = async (req, res) => {
    try {
        const filter = { isDeleted: false };
        if (req.query.isSeen === 'true') {
            filter.isSeen = true;
        } else if (req.query.isSeen !== undefined) {
            filter.isSeen = false;
        }
        const messages = await Message.find(filter).sort({ createdAt: -1 });
        res.status(200).json({ message: 'messages fetched successfully', data: messages });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getMessageById = async (req, res) => {
    try {
        const message = await Message.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { isSeen: true },
            { new: true }
        );
        if (!message) {
            return res.status(404).json({ message: 'message not found', data: null });
        }
        res.status(200).json({ message: 'message fetched successfully', data: message });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const changeMessageStatus = async (req, res) => {
    try {
        const { status } = req.body;
        if (status !== 'Pending' && status !== 'Replied' && status !== 'Rejected') {
            return res.status(400).json({ message: 'invalid status', data: null });
        }
        const message = await Message.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { status, isSeen: true },
            { new: true }
        );
        if (!message) {
            return res.status(404).json({ message: 'message not found', data: null });
        }
        res.status(200).json({ message: 'message status updated successfully', data: message });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const deleteMessage = async (req, res) => {
    try {
        const message = await Message.findOneAndUpdate({ _id: req.params.id, isDeleted: false }, { isDeleted: true });
        if (!message) {
            return res.status(404).json({ message: 'message not found', data: null });
        }
        res.status(200).json({ message: 'message deleted successfully', data: null });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
module.exports = { sendMessage, getAllMessages, getMessageById, changeMessageStatus, deleteMessage };
