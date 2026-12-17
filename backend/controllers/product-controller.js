const Product = require('../models/product-model');
const Category = require('../models/category-model');
const Subcategory = require('../models/subcategory-model');
const makeSlug = require('../utils/make-slug');
const { getCurrentSeason, productForUser } = require('../utils/product-helper');

const shownFilter = () => {
    return {
        isDeleted: false,
        isAvailable: true,
        season: { $in: ['all', getCurrentSeason()] }
    };
};
const getAllProducts = async (req, res) => {
    try {
        const filter = shownFilter();
        const { category, subcategory, search } = req.query;
        if (category) {
            const cat = await Category.findOne({ slug: category, isDeleted: false });
            if (!cat) {
                return res.status(404).json({ message: 'category not found', data: null });
            }
            filter.category = cat._id;
        }
        if (subcategory) {
            const sub = await Subcategory.findOne({ slug: subcategory, isDeleted: false });
            if (!sub) {
                return res.status(404).json({ message: 'subcategory not found', data: null });
            }
            filter.subcategory = sub._id;
        }
        if (search) {
            filter.name = { $regex: search, $options: 'i' };
        }
        const products = await Product.find(filter)
            .populate('category', 'name slug')
            .populate('subcategory', 'name slug')
            .sort({ createdAt: -1 });
        res.status(200).json({ message: 'products fetched successfully', data: products.map((product) => productForUser(product)) });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getNewArrivals = async (req, res) => {
    try {
        const filter = shownFilter();
        filter.isNewArrival = true;
        const products = await Product.find(filter);
        res.status(200).json({ message: 'new arrivals fetched successfully', data: products.map((product) => productForUser(product)) });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getBestSellers = async (req, res) => {
    try {
        const filter = shownFilter();
        filter.isBestSeller = true;
        const products = await Product.find(filter);
        res.status(200).json({ message: 'best sellers fetched successfully', data: products.map((product) => productForUser(product)) });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getProductBySlug = async (req, res) => {
    try {
        const filter = shownFilter();
        filter.slug = req.params.slug;
        const product = await Product.findOne(filter)
            .populate('category', 'name slug')
            .populate('subcategory', 'name slug');
        if (!product) {
            return res.status(404).json({ message: 'product not found', data: null });
        }
        res.status(200).json({ message: 'product fetched successfully', data: productForUser(product) });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getRelatedProducts = async (req, res) => {
    try {
        const product = await Product.findOne({ slug: req.params.slug, isDeleted: false });
        if (!product) {
            return res.status(404).json({ message: 'product not found', data: null });
        }
        const filter = shownFilter();
        filter.subcategory = product.subcategory;
        filter._id = { $ne: product._id };
        const products = await Product.find(filter).limit(4);
        res.status(200).json({ message: 'related products fetched successfully', data: products.map((product) => productForUser(product)) });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const getAllProductsForAdmin = async (req, res) => {
    try {
        const products = await Product.find({ isDeleted: false })
            .populate('category', 'name slug')
            .populate('subcategory', 'name slug')
            .sort({ createdAt: -1 });
        res.status(200).json({ message: 'products fetched successfully', data: products });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const addProduct = async (req, res) => {
    try {
        const { name, desc, price, stock, isAvailable, season, category, subcategory, isNewArrival, isBestSeller } = req.body;
        if (!name || price === undefined || !category || !subcategory) {
            return res.status(400).json({ message: 'name, price, category and subcategory are required', data: null });
        }
        let slug = makeSlug(name);
        const exist = await Product.findOne({ slug });
        if (exist) {
            slug = slug + '-' + Date.now();
        }
        let imgURL = '';
        if (req.file) {
            imgURL = req.file.filename;
        }
        const product = await Product.create({
            name, slug, desc, price, stock, imgURL, isAvailable, season,
            category, subcategory, isNewArrival, isBestSeller
        });
        res.status(201).json({ message: 'product added successfully', data: product });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const updateProduct = async (req, res) => {
    try {
        const updateData = req.body;
        delete updateData.slug;
        delete updateData.isDeleted;
        if (updateData.name) {
            updateData.slug = makeSlug(updateData.name);
            const exist = await Product.findOne({ slug: updateData.slug, _id: { $ne: req.params.id } });
            if (exist) {
                updateData.slug = updateData.slug + '-' + Date.now();
            }
        }
        if (req.file) {
            updateData.imgURL = req.file.filename;
        }
        const product = await Product.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            updateData,
            { new: true, runValidators: true }
        );
        if (!product) {
            return res.status(404).json({ message: 'product not found', data: null });
        }
        res.status(200).json({ message: 'product updated successfully', data: product });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { isDeleted: true },
            { new: true }
        );
        if (!product) {
            return res.status(404).json({ message: 'product not found', data: null });
        }
        res.status(200).json({ message: 'product deleted successfully', data: null });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
module.exports = {
    getAllProducts,
    getNewArrivals,
    getBestSellers,
    getProductBySlug,
    getRelatedProducts,
    getAllProductsForAdmin,
    addProduct,
    updateProduct,
    deleteProduct
};
