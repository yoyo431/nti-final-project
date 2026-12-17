const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: '' },
    subject: { type: String, default: '' },
    message: { type: String, required: true },
    isSeen: { type: Boolean, default: false },
    status: { type: String, enum: ['Pending', 'Replied', 'Rejected'], default: 'Pending' },
    isDeleted: { type: Boolean, default: false }
}, { timestamps: true });
const Message = mongoose.model('Message', messageSchema);
module.exports = Message;
