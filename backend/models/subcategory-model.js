const mongoose = require('mongoose');

const subcategorySchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    isShown: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false }
}, { timestamps: true });
const Subcategory = mongoose.model('Subcategory', subcategorySchema);
module.exports = Subcategory;
