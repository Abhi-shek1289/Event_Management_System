# Event Management System

A comprehensive Event Management System with a Node.js/Express backend and a responsive HTML/CSS/JavaScript frontend.

## Features

### User Features
- User registration and login
- Browse vendors by category (Catering, Florist, Decoration, Lighting)
- View vendor products
- Add/remove items from cart
- Checkout with shipping and billing details
- Order tracking
- Payment method selection (Cash, UPI, Credit Card)

### Vendor Features
- Vendor registration and login
- Add/manage products
- View product status
- Manage product inventory
- Track customer requests

### Admin Features
- Admin dashboard
- Manage users (view, update, delete)
- Manage vendors (view, update, delete)
- View all orders
- Update order status
- Membership management for vendors

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose (ODM)
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript
- REST API integration

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the project directory:
```bash
cd event_management_system
```

2. Install dependencies:
```bash
npm install
```

3. Create a .env file with the following configuration:
```
MONGODB_URI=mongodb://localhost:27017/event_management_system
PORT=5000
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

The frontend is served from the `public/index.html` file. Once the backend is running, open your browser and navigate to:
```
http://localhost:5000
```

## API Endpoints

### Users
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (Admin only)

### Vendors
- `POST /api/vendors/register` - Register a new vendor
- `POST /api/vendors/login` - Login vendor
- `GET /api/vendors` - Get all vendors (Admin only)
- `GET /api/vendors/:id` - Get vendor by ID
- `PUT /api/vendors/:id` - Update vendor
- `DELETE /api/vendors/:id` - Delete vendor (Admin only)
- `PUT /api/vendors/:id/membership` - Update vendor membership

### Products
- `GET /api/products` - Get all products
- `GET /api/products/category/:category` - Get products by category
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/vendor/:vendorId` - Get products by vendor
- `POST /api/products` - Create product (Vendor only)
- `PUT /api/products/:id` - Update product (Vendor only)
- `DELETE /api/products/:id` - Delete product (Vendor only)

### Orders
- `POST /api/orders` - Create order (User only)
- `GET /api/orders` - Get all orders (Admin only)
- `GET /api/orders/user/orders` - Get user orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id` - Update order status (Admin only)
- `DELETE /api/orders/:id` - Delete order (Admin only)

### Cart
- `POST /api/cart/add` - Add to cart (User only)
- `GET /api/cart` - Get cart (User only)
- `PUT /api/cart/update` - Update cart item (User only)
- `DELETE /api/cart/remove` - Remove from cart (User only)
- `DELETE /api/cart` - Clear cart (User only)

## Demo Credentials

### Admin
- Email: admin@example.com
- Password: admin123

### Test Vendor
- Email: vendor@example.com
- Password: vendor123

### Test User
- Email: user@example.com
- Password: user123

## Database Schema

### Users
- name: String
- email: String (unique)
- password: String (hashed)
- address: String
- phone: String
- status: String (Active/Inactive)
- role: String (User/Admin)
- createdAt: Date

### Vendors
- name: String
- email: String (unique)
- password: String (hashed)
- category: String (Catering/Florist/Decoration/Lighting)
- description: String
- phone: String
- address: String
- status: String (Active/Inactive)
- membership: Object
- createdAt: Date

### Products
- name: String
- price: Number
- description: String
- image: String
- vendor: ObjectId (ref: Vendor)
- status: String (Available/Out of Stock)
- createdAt: Date

### Orders
- user: ObjectId (ref: User)
- items: Array of Objects
- totalAmount: Number
- shippingDetails: Object
- paymentMethod: String
- status: String (Received/Ready for Shipping/Out For Delivery/Delivered)
- createdAt: Date

### Cart
- user: ObjectId (ref: User)
- items: Array of Objects
- updatedAt: Date

## Project Structure

```
event_management_system/
├── config/
│   └── db.js                 # MongoDB connection
├── models/
│   ├── User.js               # User schema
│   ├── Vendor.js             # Vendor schema
│   ├── Product.js            # Product schema
│   ├── Order.js              # Order schema
│   └── Cart.js               # Cart schema
├── controllers/
│   ├── userController.js     # User operations
│   ├── vendorController.js   # Vendor operations
│   ├── productController.js  # Product operations
│   ├── orderController.js    # Order operations
│   └── cartController.js     # Cart operations
├── middleware/
│   └── auth.js               # JWT authentication
├── routes/
│   ├── userRoutes.js         # User routes
│   ├── vendorRoutes.js       # Vendor routes
│   ├── productRoutes.js      # Product routes
│   ├── orderRoutes.js        # Order routes
│   └── cartRoutes.js         # Cart routes
├── public/
│   └── index.html            # Frontend
├── server.js                 # Main server file
├── package.json              # Dependencies
├── .env                      # Environment variables
└── README.md                 # This file
```

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- CORS enabled
- Role-based access control
- Input validation

## Future Enhancements

- Email notifications
- Payment gateway integration
- File upload for product images
- Advanced search and filtering
- Wishlist functionality
- Customer reviews and ratings
- Vendor analytics dashboard
- Mobile app

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- For Atlas, ensure IP is whitelisted

### Port Already in Use
- Change PORT in .env file
- Or kill the process using the port

### CORS Errors
- Ensure frontend is on correct port
- Check API_URL in frontend code

## Support

For any issues or questions, please refer to the documentation or create an issue in the repository.

## License

This project is licensed under the ISC License.
