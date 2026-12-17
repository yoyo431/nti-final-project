const express = require('express');
const { verifyToken, isAdmin } = require('../middlewares/auth-middleware');
const {
    getAcceptedTestimonials, addTestimonial,
    getAllTestimonials, changeTestimonialStatus, deleteTestimonial
} = require('../controllers/testimonial-controller');
const router = express.Router();
router.get('/', getAcceptedTestimonials);
router.post('/', verifyToken, addTestimonial);
router.get('/admin/all', verifyToken, isAdmin, getAllTestimonials);
router.patch('/:id/status', verifyToken, isAdmin, changeTestimonialStatus);
router.delete('/:id', verifyToken, isAdmin, deleteTestimonial);
module.exports = router;
