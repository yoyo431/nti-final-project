const Category = require('../models/category-model');
const Subcategory = require('../models/subcategory-model');
const makeSlug = require('../utils/make-slug');

const getShownCategories = async (req, res) => {
    try {
        const categories = await Category.find({ isDeleted: false, isShown: true });
        res.status(200).json({ message: 'categories fetched successfully', data: categories });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};

const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find({ isDeleted: false });
        res.status(200).json({ message: 'categories fetched successfully', data: categories });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getCategoryBySlug = async (req, res) => {
    try {
        const category = await Category.findOne({ slug: req.params.slug, isDeleted: false, isShown: true });
        if (!category) {
            return res.status(404).json({ message: 'category not found', data: null });
        }
        const subcategories = await Subcategory.find({ category: category._id, isDeleted: false, isShown: true });
        res.status(200).json({ message: 'category fetched successfully', data: { category, subcategories } });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const addCategory = async (req, res) => {
    try {
        const { name, isShown } = req.body;
        if (!name) {
            return res.status(400).json({ message: 'name is required', data: null });
        }
        const slug = makeSlug(name);
        const exist = await Category.findOne({ slug });
        if (exist) {
            return res.status(400).json({ message: 'category already exists', data: null });
        }
        let imgURL = '';
        if (req.file) {
            imgURL = req.file.filename;
        }
        const category = await Category.create({ name, slug, isShown, imgURL });
        res.status(201).json({ message: 'category added successfully', data: category });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const updateCategory = async (req, res) => {
    try {
        const { name, isShown } = req.body;
        const updateData = {};
        if (name) {
            updateData.name = name;
            updateData.slug = makeSlug(name);
        }
        if (isShown !== undefined) {
            updateData.isShown = isShown;
        }
        if (req.file) {
            updateData.imgURL = req.file.filename;
        }
        const category = await Category.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            updateData,
            { new: true }
        );
        if (!category) {
            return res.status(404).json({ message: 'category not found', data: null });
        }
        res.status(200).json({ message: 'category updated successfully', data: category });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const deleteCategory = async (req, res) => {
    try {
        const category = await Category.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { isDeleted: true },
            { new: true }
        );
        if (!category) {
            return res.status(404).json({ message: 'category not found', data: null });
        }
        res.status(200).json({ message: 'category deleted successfully', data: null });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
module.exports = {
    getShownCategories,
    getAllCategories,
    getCategoryBySlug,
    addCategory,
    updateCategory,
    deleteCategory
};
