const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', default: null },
    name: { type: String, required: true },
    rank: { type: Number, required: true, min: 1, max: 5 },
    message: { type: String, required: true },
    status: { type: String, enum: ['Pending', 'Accepted', 'Rejected'], default: 'Pending' },
    isDeleted: { type: Boolean, default: false }
}, { timestamps: true });
const Testimonial = mongoose.model('Testimonial', testimonialSchema);
module.exports = Testimonial;
