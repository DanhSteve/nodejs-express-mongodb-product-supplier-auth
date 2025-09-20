const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { ensureAuthenticated } = require('../middleware/auth');

router.get('/', ensureAuthenticated, productController.listProducts);

router.get('/add', ensureAuthenticated, productController.getProductForm);
router.post('/add', ensureAuthenticated, productController.createProduct);

router.get('/edit/:id', ensureAuthenticated, productController.getProductForm);
router.post('/edit/:id', ensureAuthenticated, productController.updateProduct);

router.post('/delete/:id', ensureAuthenticated, productController.deleteProduct);

module.exports = router;