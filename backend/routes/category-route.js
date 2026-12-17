const express = require('express');
const { verifyToken, isAdmin } = require('../middlewares/auth-middleware');
const upload = require('../middlewares/upload-middleware');
const {
    getShownCategories, getAllCategories, getCategoryBySlug,
    addCategory, updateCategory, deleteCategory
} = require('../controllers/category-controller');
const router = express.Router();
router.get('/', getShownCategories);
router.get('/admin/all', verifyToken, isAdmin, getAllCategories);
router.get('/:slug', getCategoryBySlug);
router.post('/', verifyToken, isAdmin, upload.single('img'), addCategory);
router.put('/:id', verifyToken, isAdmin, upload.single('img'), updateCategory);
router.delete('/:id', verifyToken, isAdmin, deleteCategory);
module.exports = router;
