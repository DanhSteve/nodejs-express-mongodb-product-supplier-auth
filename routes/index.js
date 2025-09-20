const express = require('express');
const router = express.Router();
const { ensureAuthenticated } = require('../middleware/auth');
const Product = require('../models/product');
const Supplier = require('../models/supplier');

router.get('/', async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    const filterSupplier = req.query.supplier || '';
    const searchName = req.query.search || '';

    let query = {};
    if (filterSupplier) query.supplier = filterSupplier;
    if (searchName) query.name = { $regex: searchName, $options: 'i' };

    const products = await Product.find(query).populate('supplier');

    res.render('index', {
      user: req.session.username,
      products,
      suppliers,
      filterSupplier,
      searchName,
    });
  } catch (err) {
    req.flash('error_msg', 'Lỗi khi tải trang chủ');
    res.render('index', { user: req.session.username, products: [], suppliers: [] });
  }
});

module.exports = router;