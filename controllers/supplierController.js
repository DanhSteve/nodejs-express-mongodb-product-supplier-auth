const Supplier = require('../models/supplier');

exports.listSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.render('suppliers/index', { suppliers });
  } catch (err) {
    req.flash('error_msg', 'Lỗi khi lấy danh sách nhà cung cấp');
    res.redirect('/');
  }
};

exports.getSupplierForm = async (req, res) => {
  const id = req.params.id;
  if (id) {
    try {
      const supplier = await Supplier.findById(id);
      if (!supplier) {
        req.flash('error_msg', 'Nhà cung cấp không tồn tại');
        return res.redirect('/suppliers');
      }
      res.render('suppliers/form', { supplier });
    } catch (err) {
      req.flash('error_msg', 'Lỗi khi lấy nhà cung cấp');
      res.redirect('/suppliers');
    }
  } else {
    res.render('suppliers/form', { supplier: null });
  }
};

exports.createSupplier = async (req, res) => {
  const { name, address, phone } = req.body;
  let errors = [];

  // Kiểm tra nâng cao
  if (!name || !address || !phone) {
    errors.push({ msg: 'Vui lòng nhập đầy đủ thông tin' });
  }
  if (typeof name !== 'string' || name.length < 2 || /[^a-zA-Z0-9\sÀ-ỹ]/.test(name)) {
    errors.push({ msg: 'Tên nhà cung cấp phải từ 2 ký tự, không chứa ký tự đặc biệt' });
  }
  if (typeof address !== 'string' || address.length < 2) {
    errors.push({ msg: 'Địa chỉ phải từ 2 ký tự trở lên' });
  }
  const phoneRegex = /^[0-9]{9,15}$/;
  if (!phoneRegex.test(phone)) {
    errors.push({ msg: 'Số điện thoại không hợp lệ (9-15 số)' });
  }

  if (errors.length > 0) {
    return res.render('suppliers/form', { errors, supplier: { name, address, phone } });
  }

  try {
    const newSupplier = new Supplier({ name, address, phone });
    await newSupplier.save();
    req.flash('success_msg', 'Thêm nhà cung cấp thành công');
    res.redirect('/suppliers');
  } catch (err) {
    console.error(err);
    errors.push({ msg: 'Lỗi server, vui lòng thử lại' });
    res.render('suppliers/form', { errors, supplier: { name, address, phone } });
  }
};

exports.updateSupplier = async (req, res) => {
  const id = req.params.id;
  const { name, address, phone } = req.body;
  let errors = [];

  // Kiểm tra nâng cao
  if (!name || !address || !phone) {
    errors.push({ msg: 'Vui lòng nhập đầy đủ thông tin' });
  }
  if (typeof name !== 'string' || name.length < 2 || /[^a-zA-Z0-9\sÀ-ỹ]/.test(name)) {
    errors.push({ msg: 'Tên nhà cung cấp phải từ 2 ký tự, không chứa ký tự đặc biệt' });
  }
  if (typeof address !== 'string' || address.length < 2) {
    errors.push({ msg: 'Địa chỉ phải từ 2 ký tự trở lên' });
  }
  const phoneRegex = /^[0-9]{9,15}$/;
  if (!phoneRegex.test(phone)) {
    errors.push({ msg: 'Số điện thoại không hợp lệ (9-15 số)' });
  }

  if (errors.length > 0) {
    return res.render('suppliers/form', { errors, supplier: { _id: id, name, address, phone } });
  }

  try {
    const supplier = await Supplier.findById(id);
    if (!supplier) {
      req.flash('error_msg', 'Nhà cung cấp không tồn tại');
      return res.redirect('/suppliers');
    }
    supplier.name = name;
    supplier.address = address;
    supplier.phone = phone;
    await supplier.save();
    req.flash('success_msg', 'Cập nhật nhà cung cấp thành công');
    res.redirect('/suppliers');
  } catch (err) {
    console.error(err);
    errors.push({ msg: 'Lỗi server, vui lòng thử lại' });
    res.render('suppliers/form', { errors, supplier: { _id: id, name, address, phone } });
  }
};

exports.deleteSupplier = async (req, res) => {
  const id = req.params.id;
  try {
    await Supplier.findByIdAndDelete(id);
    req.flash('success_msg', 'Xóa nhà cung cấp thành công');
    res.redirect('/suppliers');
  } catch (err) {
    req.flash('error_msg', 'Lỗi khi xóa nhà cung cấp');
    res.redirect('/suppliers');
  }
};