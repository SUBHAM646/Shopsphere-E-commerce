# ShopSphere - Full Stack MERN E-Commerce Platform

## Overview

ShopSphere is a modern full-stack MERN e-commerce web application developed to simulate a real-world online shopping platform. The project includes user authentication, admin dashboard, product management, shopping cart, wishlist, OTP-based password reset, and an advanced QR-based dummy UPI payment simulation system with realtime payment tracking.

The application follows REST API architecture and MVC design pattern using React.js, Node.js, Express.js, and MongoDB.

---

# Features

## User Features

* User Registration & Login
* JWT Authentication
* OTP-Based Password Reset
* Product Browsing & Filtering
* Add to Cart
* Wishlist Management
* Checkout System
* QR-Based Dummy UPI Payment
* Order Tracking

## Admin Features

* Admin Dashboard
* Add / Update / Delete Products
* Product Image Upload
* Order Management
* Payment Status Management

---

# Tech Stack

## Frontend

* React.js
* Vite
* Tailwind CSS
* React Router DOM
* Axios
* React Context API

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcryptjs
* Nodemailer
* Multer

---

# Advanced Features

* Cross-device QR payment simulation
* Realtime payment status polling
* OTP email verification
* Role-based authorization
* Responsive UI
* REST API architecture
* MVC folder structure

---

# Installation Guide

## Step 1: Clone Repository

```bash
git clone https://github.com/SUBHAM646/Shopsphere-E-commerce.git
```

---

## Step 2: Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

## Step 3: Install Backend Dependencies

```bash
cd ../backend
npm install
```

---

## Step 4: Setup Environment Variables

Create `.env` file inside backend folder.

Example:

```env
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
```

---

## Step 5: Run Backend Server

```bash
npm run dev
```

---

## Step 6: Run Frontend

Open another terminal:

```bash
cd frontend
npm run dev -- --host
```

---

# Default URLs

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

---

# Payment Flow

The project includes a custom QR-based dummy UPI payment simulation system. Users can scan the generated QR code from mobile devices and complete a simulated payment process. The checkout page automatically detects payment success in realtime using polling.

---

# Future Improvements

* Real Razorpay integration
* Cloudinary image storage
* Invoice PDF generation
* Live order tracking
* Email receipts
* Deployment on cloud platforms

---
