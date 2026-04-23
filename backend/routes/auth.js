const express = require('express');
const router = express.Router();
const { signup, login, logout, getMe, googleLogin } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/signup', signup);
router.post('/login', login);
router.post('/logout', logout);
router.post('/google-login', googleLogin);
router.get('/me', protect, getMe);

module.exports = router;
