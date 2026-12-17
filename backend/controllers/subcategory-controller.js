const Subcategory = require('../models/subcategory-model');
const Category = require('../models/category-model');
const makeSlug = require('../utils/make-slug');

const getShownSubcategories = async (req, res) => {
    try {
        const subcategories = await Subcategory.find({ isDeleted: false, isShown: true }).populate('category', 'name slug');
        res.status(200).json({ message: 'subcategories fetched successfully', data: subcategories });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getAllSubcategories = async (req, res) => {
    try {
        const subcategories = await Subcategory.find({ isDeleted: false }).populate('category', 'name slug');
        res.status(200).json({ message: 'subcategories fetched successfully', data: subcategories });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getSubcategoryBySlug = async (req, res) => {
    try {
        const subcategory = await Subcategory.findOne({ slug: req.params.slug, isDeleted: false, isShown: true }).populate('category', 'name slug');
        if (!subcategory) {
            return res.status(404).json({ message: 'subcategory not found', data: null });
        }
        res.status(200).json({ message: 'subcategory fetched successfully', data: subcategory });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const addSubcategory = async (req, res) => {
    try {
        const { name, category, isShown } = req.body;
        if (!name || !category) {
            return res.status(400).json({ message: 'name and category are required', data: null });
        }
        const parent = await Category.findOne({ _id: category, isDeleted: false });
        if (!parent) {
            return res.status(404).json({ message: 'category not found', data: null });
        }
        const slug = makeSlug(parent.name + ' ' + name);
        const exist = await Subcategory.findOne({ slug });
        if (exist) {
            return res.status(400).json({ message: 'subcategory already exists', data: null });
        }
        const subcategory = await Subcategory.create({ name, slug, category, isShown });
        res.status(201).json({ message: 'subcategory added successfully', data: subcategory });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const updateSubcategory = async (req, res) => {
    try {
        const subcategory = await Subcategory.findOne({ _id: req.params.id, isDeleted: false });
        if (!subcategory) {
            return res.status(404).json({ message: 'subcategory not found', data: null });
        }
        const { name, category, isShown } = req.body;
        if (category) {
            subcategory.category = category;
        }
        if (name) {
            subcategory.name = name;
        }
        if (isShown !== undefined) {
            subcategory.isShown = isShown;
        }
        if (name || category) {
            const parent = await Category.findById(subcategory.category);
            subcategory.slug = makeSlug(parent.name + ' ' + subcategory.name);
        }
        await subcategory.save();
        res.status(200).json({ message: 'subcategory updated successfully', data: subcategory });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const deleteSubcategory = async (req, res) => {
    try {
        const subcategory = await Subcategory.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { isDeleted: true },
            { new: true }
        );
        if (!subcategory) {
            return res.status(404).json({ message: 'subcategory not found', data: null });
        }
        res.status(200).json({ message: 'subcategory deleted successfully', data: null });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
module.exports = {
    getShownSubcategories,
    getAllSubcategories,
    getSubcategoryBySlug,
    addSubcategory,
    updateSubcategory,
    deleteSubcategory
};
