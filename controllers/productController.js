const Product = require('../models/product');
const Supplier = require('../models/supplier');

exports.listProducts = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    const filterSupplier = req.query.supplier || '';
    const searchName = req.query.search || '';

    let query = {};
    if (filterSupplier) query.supplier = filterSupplier;
    if (searchName) query.name = { $regex: searchName, $options: 'i' };

    const products = await Product.find(query).populate('supplier');
    res.render('products/index', { products, suppliers, filterSupplier, searchName });
  } catch (err) {
    req.flash('error_msg', 'Lỗi khi lấy danh sách sản phẩm');
    res.redirect('/');
  }
};

exports.getProductForm = async (req, res) => {
  const id = req.params.id;
  const suppliers = await Supplier.find();
  if (id) {
    try {
      const product = await Product.findById(id);
      if (!product) {
        req.flash('error_msg', 'Sản phẩm không tồn tại');
        return res.redirect('/products');
      }
      res.render('products/form', { product, suppliers });
    } catch (err) {
      req.flash('error_msg', 'Lỗi khi lấy sản phẩm');
      res.redirect('/products');
    }
  } else {
    res.render('products/form', { product: null, suppliers });
  }
};

exports.createProduct = async (req, res) => {
  const { name, price, quantity, supplier } = req.body;
  let errors = [];

  // Kiểm tra nâng cao
  if (!name || !price || !quantity || !supplier) {
    errors.push({ msg: 'Vui lòng nhập đầy đủ thông tin' });
  }
  if (typeof name !== 'string' || name.length < 2 || /[^a-zA-Z0-9\sÀ-ỹ]/.test(name)) {
    errors.push({ msg: 'Tên sản phẩm phải từ 2 ký tự, không chứa ký tự đặc biệt' });
  }
  if (isNaN(price) || price <= 0) {
    errors.push({ msg: 'Giá phải là số lớn hơn 0' });
  }
  if (!Number.isInteger(Number(quantity)) || quantity < 0) {
    errors.push({ msg: 'Số lượng phải là số nguyên >= 0' });
  }

  const suppliers = await Supplier.find();

  if (errors.length > 0) {
    return res.render('products/form', { errors, product: { name, price, quantity, supplier }, suppliers });
  }

  try {
    const newProduct = new Product({ name, price, quantity, supplier });
    await newProduct.save();
    req.flash('success_msg', 'Thêm sản phẩm thành công');
    res.redirect('/products');
  } catch (err) {
    console.error(err);
    errors.push({ msg: 'Lỗi server, vui lòng thử lại' });
    res.render('products/form', { errors, product: { name, price, quantity, supplier }, suppliers });
  }
};

exports.updateProduct = async (req, res) => {
  const id = req.params.id;
  const { name, price, quantity, supplier } = req.body;
  let errors = [];

  // Kiểm tra nâng cao
  if (!name || !price || !quantity || !supplier) {
    errors.push({ msg: 'Vui lòng nhập đầy đủ thông tin' });
  }
  if (typeof name !== 'string' || name.length < 2 || /[^a-zA-Z0-9\sÀ-ỹ]/.test(name)) {
    errors.push({ msg: 'Tên sản phẩm phải từ 2 ký tự, không chứa ký tự đặc biệt' });
  }
  if (isNaN(price) || price <= 0) {
    errors.push({ msg: 'Giá phải là số lớn hơn 0' });
  }
  if (!Number.isInteger(Number(quantity)) || quantity < 0) {
    errors.push({ msg: 'Số lượng phải là số nguyên >= 0' });
  }

  const suppliers = await Supplier.find();

  if (errors.length > 0) {
    return res.render('products/form', { errors, product: { _id: id, name, price, quantity, supplier }, suppliers });
  }

  try {
    const product = await Product.findById(id);
    if (!product) {
      req.flash('error_msg', 'Sản phẩm không tồn tại');
      return res.redirect('/products');
    }
    product.name = name;
    product.price = price;
    product.quantity = quantity;
    product.supplier = supplier;
    await product.save();
    req.flash('success_msg', 'Cập nhật sản phẩm thành công');
    res.redirect('/products');
  } catch (err) {
    console.error(err);
    errors.push({ msg: 'Lỗi server, vui lòng thử lại' });
    res.render('products/form', { errors, product: { _id: id, name, price, quantity, supplier }, suppliers });
  }
};

// Đã hoàn thiện ở phần trước, chỉ còn hàm xóa sản phẩm:

exports.deleteProduct = async (req, res) => {
  const id = req.params.id;
  try {
    await Product.findByIdAndDelete(id);
    req.flash('success_msg', 'Xóa sản phẩm thành công');
    res.redirect('/products');
  } catch (err) {
    req.flash('error_msg', 'Lỗi khi xóa sản phẩm');
    res.redirect('/products');
  }
};