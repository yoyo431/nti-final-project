const express = require('express');
const { verifyToken, isAdmin } = require('../middlewares/auth-middleware');
const {
    getAllSocialLinks, addSocialLink, updateSocialLink, deleteSocialLink
} = require('../controllers/social-link-controller');
const router = express.Router();
router.get('/', getAllSocialLinks);
router.post('/', verifyToken, isAdmin, addSocialLink);
router.put('/:id', verifyToken, isAdmin, updateSocialLink);
router.delete('/:id', verifyToken, isAdmin, deleteSocialLink);
module.exports = router;
