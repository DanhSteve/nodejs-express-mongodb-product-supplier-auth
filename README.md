# Product and Supplier Management Application with Node.js, Express, MongoDB, and Authentication

## Overview
This project is a web application for managing suppliers and products, built with Node.js, Express, MongoDB, and EJS. It provides full CRUD operations for suppliers and products, user authentication, and a user-friendly interface for searching and filtering products.

## Features
- **Supplier Management:**
  - Add, edit, delete, and view suppliers
  - Supplier information includes: name, address, phone number
- **Product Management:**
  - Add, edit, delete, and view products
  - Product information includes: name, price, quantity, and reference to supplier
- **User Authentication:**
  - Register, login, logout, and forgot password
  - User information includes: username, password, email, phone
  - Authentication uses cookies and sessions
- **Homepage:**
  - Menu to filter products by supplier name
  - Search bar to find products by name
- **Access Control:**
  - Only logged-in users can manage suppliers and products

## Project Structure
```
project-root/
├─ package.json
├─ app.js
├─ .env
├─ /config
│  └─ session.js
├─ /models
│  ├─ user.js
│  ├─ supplier.js
│  └─ product.js
├─ /controllers
│  ├─ authController.js
│  ├─ supplierController.js
│  └─ productController.js
├─ /routes
│  ├─ index.js
│  ├─ auth.js
│  ├─ suppliers.js
│  └─ products.js
├─ /middleware
│  └─ auth.js
├─ /views
│  ├─ /partials
│  │  ├─ header.ejs
│  │  ├─ footer.ejs
│  │  └─ layout.ejs
│  ├─ index.ejs
│  ├─ register.ejs
│  ├─ login.ejs
│  ├─ forgot.ejs
│  ├─ /products
│  │  ├─ index.ejs
│  │  └─ form.ejs
│  └─ /suppliers
│     ├─ index.ejs
│     └─ form.ejs
├─ /public
│  └─ /css
│     └─ /js
```

## Getting Started
1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment:**
   - Create a `.env` file with your MongoDB URI and session secret
3. **Seed sample data:**
   ```bash
   node seed.js
   ```
4. **Run the app:**
   ```bash
   node app.js
   ```
5. **Access the website:**
   - Open [http://localhost:3000](http://localhost:3000) in my browser

## Technologies Used
- Node.js
- Express
- MongoDB & Mongoose
- EJS (Embedded JavaScript Templates)
- Bootstrap (UI)

## Author
- Cong Danh
