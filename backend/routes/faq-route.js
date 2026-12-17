const express = require('express');
const { verifyToken, isAdmin } = require('../middlewares/auth-middleware');
const { getAllFaqs, addFaq, updateFaq, deleteFaq } = require('../controllers/faq-controller');
const router = express.Router();
router.get('/', getAllFaqs);
router.post('/', verifyToken, isAdmin, addFaq);
router.put('/:id', verifyToken, isAdmin, updateFaq);
router.delete('/:id', verifyToken, isAdmin, deleteFaq);
module.exports = router;
