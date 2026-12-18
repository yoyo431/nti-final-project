const express = require('express');
const { verifyToken, isAdmin } = require('../middlewares/auth-middleware');
const upload = require('../middlewares/upload-middleware');
const { getSetting, updateSetting } = require('../controllers/setting-controller');
const router = express.Router();
router.get('/', getSetting);
router.put('/', verifyToken, isAdmin, upload.single('heroImg'), updateSetting);
module.exports = router;
