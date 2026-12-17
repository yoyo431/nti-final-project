const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    imgURL: { type: String, default: '' },
    isShown: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false }
}, { timestamps: true });
const Category = mongoose.model('Category', categorySchema);
module.exports = Category;
