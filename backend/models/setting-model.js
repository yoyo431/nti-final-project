const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
    siteName: { type: String, default: 'My Store' },
    heroTitle: { type: String, default: 'New Season Collection' },
    heroText: { type: String, default: 'Discover the latest clothes for the whole family.' },
    heroButton: { type: String, default: 'Shop Now' },
    heroImgURL: { type: String, default: '' },
    footerText: { type: String, default: 'Clothes for Men, Women and Kids.' },
    phone: { type: String, default: '01000000000' },
    email: { type: String, default: 'info@mystore.com' },
    address: { type: String, default: 'Cairo, Egypt' }
}, { timestamps: true });
const Setting = mongoose.model('Setting', settingSchema);
module.exports = Setting;
