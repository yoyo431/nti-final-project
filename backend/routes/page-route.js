const express = require('express');
const { verifyToken, isAdmin } = require('../middlewares/auth-middleware');
const { getAllPages, getPageBySlug, updatePage } = require('../controllers/page-controller');
const router = express.Router();
router.get('/', getAllPages);
router.get('/:slug', getPageBySlug);
router.put('/:slug', verifyToken, isAdmin, updatePage);
module.exports = router;
