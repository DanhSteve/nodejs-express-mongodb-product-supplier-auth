// seed.js - Tạo dữ liệu mẫu cho User, Supplier, Product
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/user');
const Supplier = require('./models/supplier');
const Product = require('./models/product');

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const users = [
  { username: 'admin', password: '123456', email: 'admin@example.com', phone: '0123456789' },
  { username: 'user1', password: '123456', email: 'user1@example.com', phone: '0987654321' }
];

const suppliers = [
  { name: 'Nhà cung cấp A', address: 'Hà Nội', phone: '0901111111' },
  { name: 'Nhà cung cấp B', address: 'TP.HCM', phone: '0902222222' }
];

async function seed() {
  await User.deleteMany({});
  await Supplier.deleteMany({});
  await Product.deleteMany({});

  const createdUsers = await User.insertMany(users);
  const createdSuppliers = await Supplier.insertMany(suppliers);

  const products = [
    { name: 'Sản phẩm 1', price: 100000, quantity: 10, supplier: createdSuppliers[0]._id },
    { name: 'Sản phẩm 2', price: 200000, quantity: 5, supplier: createdSuppliers[1]._id },
    { name: 'Sản phẩm 3', price: 150000, quantity: 20, supplier: createdSuppliers[0]._id }
  ];
  await Product.insertMany(products);

  console.log('Seed dữ liệu thành công!');
  mongoose.connection.close();
}

seed().catch(err => {
  console.error('Lỗi seed dữ liệu:', err);
  mongoose.connection.close();
});
