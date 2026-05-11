# 📚 BookStore MERN Application

A full-stack MERN BookStore web application with user authentication, Stripe payment integration, admin dashboard, wishlist, cart system, and order management.

---

# 🚀 Features

## 👤 User Features

- User Signup & Login
- JWT Authentication
- Protected Routes
- Browse Books
- Search Books
- Add to Cart
- Wishlist Functionality
- Stripe Payment Integration
- My Orders Page
- Order Status Tracking
- Responsive UI

---

## 🛠️ Admin Features

- Admin Authentication
- Admin Dashboard
- Dynamic Dashboard Stats
- Add New Books
- Edit Books
- Delete Books
- Manage Orders
- Update Order Status
- Delete Orders
- View Users
- Responsive Admin Panel

---

# 🧰 Tech Stack

## Frontend

- React.js
- React Router DOM
- Tailwind CSS
- Axios
- Lucide React

---

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer
- Stripe API
- bcrypt.js

---

# 📂 Project Structure

```bash
BookStore/
│
├── frontend/
│   ├── src/
│   │   ├── Components/
│   │   ├── Context/
│   │   ├── Pages/
│   │   ├── AdminPannel/
│   │   ├── Layout/
│   │   └── App.jsx
│
├── backend/
│   ├── Controllers/
│   ├── Models/
│   ├── Routes/
│   ├── Middleware/
│   ├── uploads/
│   └── server.js
│
└── README.md
```

---

# ⚙️ Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/bookstore-mern.git
```

---

## 2️⃣ Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

## 3️⃣ Install Backend Dependencies

```bash
cd backend
npm install
```

---

# 🔑 Environment Variables

Create a `.env` file inside backend folder.

```env
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=your_stripe_secret
```

---

# ▶️ Run Project

## Start Backend

```bash
node server
```

---

## Start Frontend

```bash
npm run dev
```

---

# 💳 Stripe Test Card

Use this Stripe test card:

```text
Card Number: 4242 4242 4242 4242
Expiry: Any future date
CVV: Any 3 digits
```

---

# 📦 Main Functionalities

## Cart System

- Add books to cart
- Update quantity
- Remove items
- Persistent localStorage cart

---

## Wishlist

- Add/remove wishlist items
- Persistent wishlist storage

---

## Orders

- Save orders after successful payment
- User order tracking
- Admin order management
- Dynamic order status

---

## Search System

- Global navbar search
- Real-time filtering

---

# 📱 Responsive Design

Fully responsive for:

- Mobile
- Tablet
- Desktop

---

# 🔒 Authentication

- JWT Token Authentication
- Protected User Routes
- Protected Admin Routes
- Role-Based Access Control

---

# 📸 Screens Included

- Home Page
- Shop Page
- Product Details
- Cart Page
- Checkout Page
- Admin Dashboard
- Orders Management
- Users Management

---

# 🧠 Future Improvements

- Email Notifications
- Product Reviews
- Coupon System
- Pagination
- Advanced Filters
- Revenue Charts
- Deployment

---

# 👨‍💻 Author

Developed by Pankaj Singh.

---

# ⭐ Support

If you like this project, give it a ⭐ on GitHub.
