require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const flash = require('connect-flash');
const cookieParser = require('cookie-parser');
const methodOverride = require('method-override');
const sessionConfig = require('./config/session');

const expressLayouts = require('express-ejs-layouts');

const app = express();

// Kết nối MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,      // Lưu ý: tùy phiên bản driver có thể deprecated
  useUnifiedTopology: true,   // Lưu ý: tùy phiên bản driver có thể deprecated
});
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => console.log('MongoDB connected'));

// Cấu hình EJS và layouts
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layout');

// Cấu hình session
app.use(sessionConfig(mongoose.connection));

// Middleware phân tích body, cookie, flash, method override
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(flash());
app.use(methodOverride('_method'));

// Thư mục public chứa file tĩnh
app.use(express.static(path.join(__dirname, 'public')));

// Biến toàn cục cho flash messages, user, title mặc định
app.use((req, res, next) => {
  res.locals.success_msg = req.flash('success_msg');
  res.locals.error_msg = req.flash('error_msg');
  res.locals.errors = null;
  res.locals.user = req.session.username || null;
  res.locals.title = 'AL App'; // Giá trị mặc định cho title
  next();
});

// Routes
app.use('/', require('./routes/index'));
app.use('/auth', require('./routes/auth'));
app.use('/suppliers', require('./routes/suppliers'));
app.use('/products', require('./routes/products'));

// Xử lý 404 - Không tìm thấy trang
app.use((req, res) => {
  res.status(404).render('404', { title: 'Không tìm thấy trang' });
});

// Khởi động server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
