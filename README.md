# 🛍️ Zenvora Mart

### A Simple E-Commerce Shopping Cart Application

Zenvora Mart is a responsive e-commerce web application built using **React and Redux Toolkit**. Users can browse products, add items to their shopping cart, manage quantities, and view their order summary.

## ✨ Features

- 🛒 Browse and view products
- ➕ Add products to cart
- 🔄 Increase and decrease product quantities
- 🗑️ Remove products from cart
- 📦 View total cart items
- 💰 Calculate total price automatically
- 🧾 Display order summary
- 🎉 Checkout confirmation message
- 📱 Responsive user interface

## 🛠️ Technologies Used

- React.js
- JavaScript
- Redux Toolkit
- React Redux
- Vite
- HTML5
- CSS3

## 📂 Project Structure

```text
src/
├── components/
│   ├── Header.jsx
│   ├── Banner.jsx
│   ├── Cart.jsx
│   ├── ProductCard.jsx
│   ├── ProductDetails.jsx
│   └── ProductContainer.jsx
│
├── redux/
│   ├── cartSlice.jsx
│   └── store.jsx
│
├── data/
│   └── productsData.json
│
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## 🚀 Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/zenvora-mart-ecommerce.git
```

### 2. Navigate to the project folder

```bash
cd zenvora-mart-ecommerce
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

## 🛒 Cart Functionality

The application uses Redux Toolkit to manage shopping cart state.

- Adding an existing product increases its quantity.
- Different products are displayed separately.
- Quantity changes update the total price.
- Removing a product updates the cart automatically.
- Checkout displays a thank-you confirmation message.

## 🎨 UI Design

The application uses a warm cream, brown, and light blue color palette with a clean and responsive layout.

## 👩‍💻 Author

**Jaya Lakshmi C**

GitHub: [JayaJavaDev](https://github.com/JayaJavaDev)

---

⭐ If you like this project, give it a star!
