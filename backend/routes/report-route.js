const express = require('express');
const { verifyToken, isAdmin } = require('../middlewares/auth-middleware');
const { getSalesReport } = require('../controllers/report-controller');
const router = express.Router();
router.get('/sales', verifyToken, isAdmin, getSalesReport);
module.exports = router;
