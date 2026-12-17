const express = require('express');
const { verifyToken, isAdmin } = require('../middlewares/auth-middleware');
const {
    getShownSubcategories, getAllSubcategories, getSubcategoryBySlug,
    addSubcategory, updateSubcategory, deleteSubcategory
} = require('../controllers/subcategory-controller');
const router = express.Router();
router.get('/', getShownSubcategories);
router.get('/admin/all', verifyToken, isAdmin, getAllSubcategories);
router.get('/:slug', getSubcategoryBySlug);
router.post('/', verifyToken, isAdmin, addSubcategory);
router.put('/:id', verifyToken, isAdmin, updateSubcategory);
router.delete('/:id', verifyToken, isAdmin, deleteSubcategory);
module.exports = router;
