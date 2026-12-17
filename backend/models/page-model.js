const mongoose = require('mongoose');

const pageSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    content: { type: String, default: '' },
    isDeleted: { type: Boolean, default: false }
}, { timestamps: true });
const Page = mongoose.model('Page', pageSchema);
module.exports = Page;
