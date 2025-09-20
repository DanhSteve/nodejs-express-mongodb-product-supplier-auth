const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { forwardAuthenticated } = require('../middleware/auth');

router.get('/register', forwardAuthenticated, authController.getRegister);
router.post('/register', authController.postRegister);

router.get('/login', forwardAuthenticated, authController.getLogin);
router.post('/login', authController.postLogin);

router.get('/logout', authController.logout);

router.get('/forgot', forwardAuthenticated, authController.getForgot);
router.post('/forgot', authController.postForgot);

module.exports = router;