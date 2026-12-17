const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user-model');

const signup = async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;
        if (!name || !email || !phone || !password) {
            return res.status(400).json({ message: 'name, email, phone and password are required', data: null });
        }
        const exist = await User.findOne({ email: email.toLowerCase() });
        if (exist) {
            return res.status(400).json({ message: 'email already exists', data: null });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, phone, password: hashedPassword });
        res.status(201).json({ message: 'user created successfully', data: { _id: user._id, name: user.name, email: user.email } });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'email and password are required', data: null });
        }
        const user = await User.findOne({ email: email.toLowerCase(), isDeleted: false });
        if (!user) {
            return res.status(400).json({ message: 'invalid email or password', data: null });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'invalid email or password', data: null });
        }
        const token = jwt.sign(
            { _id: user._id, name: user.name, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES || '1d' }
        );
        res.status(200).json({ message: 'login successfully', data: token });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};

module.exports = { signup, login };
