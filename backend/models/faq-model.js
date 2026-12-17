const mongoose = require('mongoose');

const faqSchema = new mongoose.Schema({
    question: { type: String, required: true },
    answer: { type: String, default: '' },
    isDeleted: { type: Boolean, default: false }
}, { timestamps: true });
const Faq = mongoose.model('Faq', faqSchema);
module.exports = Faq;
