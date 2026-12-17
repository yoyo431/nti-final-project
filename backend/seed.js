require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/user-model');
const Category = require('./models/category-model');
const Subcategory = require('./models/subcategory-model');
const Product = require('./models/product-model');
const Faq = require('./models/faq-model');
const Page = require('./models/page-model');
const SocialLink = require('./models/social-link-model');
const Testimonial = require('./models/testimonial-model');
const makeSlug = require('./utils/make-slug');
const data = require('./seed-data');
const uploadsFolder = path.join(__dirname, 'uploads');
const downloadImage = async (imgId, fileName) => {
    const filePath = path.join(uploadsFolder, fileName);
    if (fs.existsSync(filePath)) {
        return fileName;
    }
    try {
        const url = `https://images.unsplash.com/${imgId}?w=800&q=80&fit=crop&fm=jpg`;
        const res = await fetch(url);
        if (!res.ok) {
            console.log('image not found: ' + imgId);
            return '';
        }
        const buffer = Buffer.from(await res.arrayBuffer());
        fs.writeFileSync(filePath, buffer);
        return fileName;
    } catch (err) {
        console.log('could not download image: ' + imgId);
        return '';
    }
};
const createUser = async (name, email, phone, role) => {
    let user = await User.findOne({ email });
    if (!user) {
        let addresses = [];
        if (role === 'user') {
            addresses = [{ title: 'Home', city: 'Cairo', street: 'Tahrir St', details: 'Building 5, floor 2', isDefault: true }];
        }
        user = await User.create({
            name,
            email,
            phone,
            password: await bcrypt.hash('123456', 10),
            role,
            addresses: addresses
        });
        console.log(`${role} created: ${email} / 123456`);
    }
    return user;
};
const seed = async () => {
    await mongoose.connect(process.env.DB_URL);
    if (!fs.existsSync(uploadsFolder)) {
        fs.mkdirSync(uploadsFolder);
    }
    await createUser('Admin', 'admin@mystore.com', '01000000000', 'admin');
    const customer = await createUser('Ahmed Ali', 'customer@mystore.com', '01111111111', 'user');
    const categories = {};
    for (const item of data.categories) {
        const slug = makeSlug(item.name);
        let category = await Category.findOne({ slug });
        if (!category) {
            category = await Category.create({ name: item.name, slug });
        }
        if (!category.imgURL) {
            category.imgURL = await downloadImage(item.img, 'category-' + slug + '.jpg');
            await category.save();
        }
        categories[item.name] = category;
        console.log('category: ' + item.name);
    }
    const subcategories = {};
    for (const item of data.subcategories) {
        const category = categories[item.category];
        const slug = makeSlug(category.name + ' ' + item.name);
        let subcategory = await Subcategory.findOne({ slug });
        if (!subcategory) {
            subcategory = await Subcategory.create({ name: item.name, slug, category: category._id });
        }
        subcategories[item.category + '-' + item.name] = subcategory;
    }
    console.log('subcategories done');
    const products = {};
    for (const item of data.products) {
        const slug = makeSlug(item.name);
        let product = await Product.findOne({ slug });
        if (!product) {
            product = await Product.create({
                name: item.name,
                slug,
                desc: item.desc,
                price: item.price,
                stock: item.stock,
                season: item.season,
                category: categories[item.category]._id,
                subcategory: subcategories[item.category + '-' + item.subcategory]._id,
                isNewArrival: item.isNewArrival || false,
                isBestSeller: item.isBestSeller || false
            });
        }
        if (!product.imgURL) {
            product.imgURL = await downloadImage(item.img, 'product-' + slug + '.jpg');
            await product.save();
        }
        products[item.name] = product;
        console.log('product: ' + item.name);
    }
    for (const item of data.faqs) {
        const exist = await Faq.findOne({ question: item.question });
        if (!exist) {
            await Faq.create(item);
        }
    }
    console.log('faqs done');
    for (const item of data.pages) {
        const page = await Page.findOne({ slug: item.slug });
        if (!page) {
            await Page.create(item);
        } else if (!page.content) {
            page.content = item.content;
            await page.save();
        }
    }
    console.log('pages done');
    for (const item of data.socialLinks) {
        const exist = await SocialLink.findOne({ name: item.name });
        if (!exist) {
            await SocialLink.create(item);
        }
    }
    console.log('social links done');
    for (const item of data.testimonials) {
        const exist = await Testimonial.findOne({ message: item.message });
        if (!exist) {
            let productId = null;
            if (item.product) {
                productId = products[item.product]._id;
            }
            await Testimonial.create({
                user: customer._id,
                name: customer.name,
                product: productId,
                rank: item.rank,
                message: item.message,
                status: 'Accepted'
            });
        }
    }
    console.log('testimonials done');
    await mongoose.disconnect();
    console.log('seed done');
};
seed();
