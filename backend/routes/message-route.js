const express = require('express');
const { verifyToken, isAdmin } = require('../middlewares/auth-middleware');
const {
    sendMessage, getAllMessages, getMessageById, changeMessageStatus, deleteMessage
} = require('../controllers/message-controller');
const router = express.Router();
router.post('/', sendMessage);
router.get('/', verifyToken, isAdmin, getAllMessages);
router.get('/:id', verifyToken, isAdmin, getMessageById);
router.patch('/:id/status', verifyToken, isAdmin, changeMessageStatus);
router.delete('/:id', verifyToken, isAdmin, deleteMessage);
module.exports = router;
