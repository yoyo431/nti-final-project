const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
    title: { type: String, default: 'Home' },
    city: { type: String, required: true },
    street: { type: String, required: true },
    details: { type: String, default: '' },
    isDefault: { type: Boolean, default: false }
});
const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'user'], default: 'user' },
    addresses: [addressSchema],
    isDeleted: { type: Boolean, default: false }
}, { timestamps: true });
const User = mongoose.model('User', userSchema);
module.exports = User;
