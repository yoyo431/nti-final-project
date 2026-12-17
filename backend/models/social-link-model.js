const mongoose = require('mongoose');

const socialLinkSchema = new mongoose.Schema({
    name: { type: String, required: true },
    url: { type: String, required: true },
    isDeleted: { type: Boolean, default: false }
}, { timestamps: true });
const SocialLink = mongoose.model('SocialLink', socialLinkSchema);
module.exports = SocialLink;
