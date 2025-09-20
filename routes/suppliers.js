const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');
const { ensureAuthenticated } = require('../middleware/auth');

router.get('/', ensureAuthenticated, supplierController.listSuppliers);

router.get('/add', ensureAuthenticated, supplierController.getSupplierForm);
router.post('/add', ensureAuthenticated, supplierController.createSupplier);

router.get('/edit/:id', ensureAuthenticated, supplierController.getSupplierForm);
router.post('/edit/:id', ensureAuthenticated, supplierController.updateSupplier);

router.post('/delete/:id', ensureAuthenticated, supplierController.deleteSupplier);

module.exports = router;