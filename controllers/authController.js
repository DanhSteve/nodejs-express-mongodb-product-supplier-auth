const User = require('../models/user');

exports.getRegister = (req, res) => {
  res.render('register');
};

exports.postRegister = async (req, res) => {
  const { username, password, password2, email, phone } = req.body;
  let errors = [];

  // Validate
  if (!username || !password || !password2 || !email || !phone) {
    errors.push({ msg: 'Vui lòng nhập đầy đủ thông tin' });
  }
  if (password !== password2) {
    errors.push({ msg: 'Mật khẩu không khớp' });
  }
  if (password.length < 6) {
    errors.push({ msg: 'Mật khẩu phải ít nhất 6 ký tự' });
  }
  // Email regex đơn giản
  const emailRegex = /\S+@\S+\.\S+/;
  if (!emailRegex.test(email)) {
    errors.push({ msg: 'Email không hợp lệ' });
  }
  // Phone regex đơn giản
  const phoneRegex = /^[0-9]{9,15}$/;
  if (!phoneRegex.test(phone)) {
    errors.push({ msg: 'Số điện thoại không hợp lệ, phải từ 9-15 số' });
  }

  if (errors.length > 0) {
    return res.render('register', { errors, username, email, phone });
  }

  try {
    const userExist = await User.findOne({ username });
    if (userExist) {
      errors.push({ msg: 'Tên đăng nhập đã tồn tại' });
      return res.render('register', { errors, username, email, phone });
    }
    const emailExist = await User.findOne({ email });
    if (emailExist) {
      errors.push({ msg: 'Email đã được đăng ký' });
      return res.render('register', { errors, username, email, phone });
    }

    const newUser  = new User({ username, password, email, phone });
    await newUser .save();

    req.flash('success_msg', 'Đăng ký thành công, bạn có thể đăng nhập');
    res.redirect('/auth/login');
  } catch (err) {
    console.error(err);
    errors.push({ msg: 'Lỗi server, vui lòng thử lại' });
    res.render('register', { errors, username, email, phone });
  }
};

exports.getLogin = (req, res) => {
  res.render('login');
};

exports.postLogin = async (req, res) => {
  const { username, password } = req.body;
  let errors = [];

  if (!username || !password) {
    errors.push({ msg: 'Vui lòng nhập đầy đủ thông tin' });
    return res.render('login', { errors, username });
  }

  try {
    const user = await User.findOne({ username });
    if (!user) {
      errors.push({ msg: 'Tên đăng nhập hoặc mật khẩu không đúng' });
      return res.render('login', { errors, username });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      errors.push({ msg: 'Tên đăng nhập hoặc mật khẩu không đúng' });
      return res.render('login', { errors, username });
    }

    // Lưu session
    req.session.userId = user._id;
    req.session.username = user.username;

    req.flash('success_msg', 'Đăng nhập thành công');
    res.redirect('/');
  } catch (err) {
    console.error(err);
    errors.push({ msg: 'Lỗi server, vui lòng thử lại' });
    res.render('login', { errors, username });
  }
};

exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) console.error(err);
    res.clearCookie('connect.sid');
    res.redirect('/auth/login');
  });
};

exports.getForgot = (req, res) => {
  res.render('forgot');
};

// Bạn có thể mở rộng chức năng quên mật khẩu ở đây
exports.postForgot = (req, res) => {
  req.flash('success_msg', 'Chức năng quên mật khẩu chưa được triển khai');
  res.redirect('/auth/forgot');
};