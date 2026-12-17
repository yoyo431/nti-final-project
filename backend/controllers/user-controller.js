const User = require('../models/user-model');

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({ isDeleted: false }).select('-password');
        res.status(200).json({ message: 'users fetched successfully', data: users });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getUserById = async (req, res) => {
    try {
        const user = await User.findOne({ _id: req.params.id, isDeleted: false }).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'user not found', data: null });
        }
        res.status(200).json({ message: 'user fetched successfully', data: user });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const changeRole = async (req, res) => {
    try {
        const { role } = req.body;
        if (role !== 'admin' && role !== 'user') {
            return res.status(400).json({ message: 'role must be admin or user', data: null });
        }
        const user = await User.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { role },
            { new: true }
        ).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'user not found', data: null });
        }
        res.status(200).json({ message: 'role updated successfully', data: user });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const deleteUser = async (req, res) => {
    try {
        const user = await User.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { isDeleted: true },
            { new: true }
        );
        if (!user) {
            return res.status(404).json({ message: 'user not found', data: null });
        }
        res.status(200).json({ message: 'user deleted successfully', data: null });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getMyProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        res.status(200).json({ message: 'profile fetched successfully', data: user });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const updateMyProfile = async (req, res) => {
    try {
        const { name, phone } = req.body;
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { name, phone },
            { new: true, runValidators: true }
        ).select('-password');
        res.status(200).json({ message: 'profile updated successfully', data: user });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const addAddress = async (req, res) => {
    try {
        const { title, city, street, details, isDefault } = req.body;
        const user = await User.findById(req.user._id);
        const makeDefault = isDefault || user.addresses.length === 0;
        if (makeDefault) {
            for (const a of user.addresses) {
                a.isDefault = false;
            }
        }
        user.addresses.push({ title, city, street, details, isDefault: makeDefault });
        await user.save();
        res.status(201).json({ message: 'address added successfully', data: user.addresses });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const updateAddress = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        const address = user.addresses.find((a) => a._id.toString() === req.params.addressId);
        if (!address) {
            return res.status(404).json({ message: 'address not found', data: null });
        }
        const { title, city, street, details } = req.body;
        if (title) {
            address.title = title;
        }
        if (city) {
            address.city = city;
        }
        if (street) {
            address.street = street;
        }
        if (details !== undefined) {
            address.details = details;
        }
        await user.save();
        res.status(200).json({ message: 'address updated successfully', data: user.addresses });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const setDefaultAddress = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        const address = user.addresses.find((a) => a._id.toString() === req.params.addressId);
        if (!address) {
            return res.status(404).json({ message: 'address not found', data: null });
        }
        for (const a of user.addresses) {
            a.isDefault = false;
        }
        address.isDefault = true;
        await user.save();
        res.status(200).json({ message: 'default address changed', data: user.addresses });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const deleteAddress = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        const address = user.addresses.find((a) => a._id.toString() === req.params.addressId);
        if (!address) {
            return res.status(404).json({ message: 'address not found', data: null });
        }
        const wasDefault = address.isDefault;
        address.deleteOne();
        if (wasDefault && user.addresses.length > 0) {
            user.addresses[0].isDefault = true;
        }
        await user.save();
        res.status(200).json({ message: 'address deleted successfully', data: user.addresses });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
module.exports = {
    getAllUsers,
    getUserById,
    changeRole,
    deleteUser,
    getMyProfile,
    updateMyProfile,
    addAddress,
    updateAddress,
    setDefaultAddress,
    deleteAddress
};
