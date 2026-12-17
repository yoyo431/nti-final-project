const express = require('express');
const { verifyToken, isAdmin } = require('../middlewares/auth-middleware');
const { getDashboardData } = require('../controllers/dashboard-controller');
const router = express.Router();
router.get('/', verifyToken, isAdmin, getDashboardData);
module.exports = router;
