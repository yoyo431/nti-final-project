const Cart = require('../models/cart-model');
const Product = require('../models/product-model');
const { productForUser } = require('../utils/product-helper');

const buildCartResponse = async (userId) => {
    let cart = await Cart.findOne({ user: userId }).populate('items.product');
    if (!cart) {
        return { items: [], total: 0, hasPriceChanges: false };
    }

    const items = [];
    let total = 0;
    let hasPriceChanges = false;

    for (const item of cart.items) {
        const product = item.product;
        if (!product || product.isDeleted) {
            continue;
        }
        const isPriceChanged = item.price !== product.price;
        if (isPriceChanged) {
            hasPriceChanges = true;
        }
        total = total + product.price * item.qty;

        items.push({
            product: productForUser(product),
            qty: item.qty,
            oldPrice: item.price,
            currentPrice: product.price,
            isPriceChanged: isPriceChanged
        });
    }

    return { items, total, hasPriceChanges };
};

const getMyCart = async (req, res) => {
    try {
        const data = await buildCartResponse(req.user._id);
        res.status(200).json({ message: 'cart fetched successfully', data });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};

const addToCart = async (req, res) => {
    try {
        const { productId } = req.body;
        const qty = Number(req.body.qty) || 1;
        const product = await Product.findOne({ _id: productId, isDeleted: false, isAvailable: true });
        if (!product) {
            return res.status(404).json({ message: 'product not found', data: null });
        }
        if (product.stock <= 0) {
            return res.status(400).json({ message: 'product is out of stock', data: null });
        }

        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            cart = new Cart({ user: req.user._id, items: [] });
        }
        const item = cart.items.find((i) => i.product.toString() === productId);
        if (item) {
            item.qty += qty;
        } else {
            cart.items.push({ product: productId, qty, price: product.price });
        }
        await cart.save();

        const data = await buildCartResponse(req.user._id);
        res.status(200).json({ message: 'product added to cart', data });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};

const updateCartItem = async (req, res) => {
    try {
        const qty = Number(req.body.qty);
        if (!qty || qty < 1) {
            return res.status(400).json({ message: 'qty must be 1 or more', data: null });
        }
        const cart = await Cart.findOne({ user: req.user._id });
        let item = null;
        if (cart) {
            item = cart.items.find((i) => i.product.toString() === req.params.productId);
        }
        if (!item) {
            return res.status(404).json({ message: 'item not found in cart', data: null });
        }
        item.qty = qty;
        await cart.save();
        const data = await buildCartResponse(req.user._id);
        res.status(200).json({ message: 'cart updated successfully', data });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};

const removeCartItem = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user._id });
        if (cart) {
            cart.items = cart.items.filter((i) => i.product.toString() !== req.params.productId);
            await cart.save();
        }
        const data = await buildCartResponse(req.user._id);
        res.status(200).json({ message: 'item removed from cart', data });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};

const mergeCart = async (req, res) => {
    try {
        const localItems = req.body.items || [];
        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            cart = new Cart({ user: req.user._id, items: [] });
        }

        for (const localItem of localItems) {
            const product = await Product.findOne({ _id: localItem.productId, isDeleted: false });
            if (!product) continue;
            const qty = Number(localItem.qty) || 1;
            const item = cart.items.find((i) => i.product.toString() === localItem.productId);
            if (item) {
                item.qty += qty;
            } else {
                let price = product.price;
                if (localItem.price !== undefined) {
                    price = Number(localItem.price);
                }
                cart.items.push({ product: product._id, qty, price });
            }
        }
        await cart.save();

        const data = await buildCartResponse(req.user._id);
        res.status(200).json({ message: 'cart merged successfully', data });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};

const checkGuestCart = async (req, res) => {
    try {
        const localItems = req.body.items || [];
        const items = [];
        let total = 0;
        let hasPriceChanges = false;

        for (const localItem of localItems) {
            const product = await Product.findOne({ _id: localItem.productId, isDeleted: false });
            if (!product) {
                continue;
            }
            const qty = Number(localItem.qty) || 1;
            let oldPrice = product.price;
            if (localItem.price !== undefined) {
                oldPrice = Number(localItem.price);
            }
            const isPriceChanged = oldPrice !== product.price;
            if (isPriceChanged) {
                hasPriceChanges = true;
            }
            total = total + product.price * qty;
            items.push({
                product: productForUser(product),
                qty: qty,
                oldPrice: oldPrice,
                currentPrice: product.price,
                isPriceChanged: isPriceChanged
            });
        }
        res.status(200).json({ message: 'cart checked successfully', data: { items, total, hasPriceChanges } });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};

module.exports = { getMyCart, addToCart, updateCartItem, removeCartItem, mergeCart, checkGuestCart };
