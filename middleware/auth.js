module.exports = {
  ensureAuthenticated: (req, res, next) => {
    if (req.session.userId) {
      return next();
    }
    req.flash('error_msg', 'Bạn cần đăng nhập để truy cập trang này');
    res.redirect('/auth/login');
  },
  forwardAuthenticated: (req, res, next) => {
    if (!req.session.userId) {
      return next();
    }
    res.redirect('/');
  },
};