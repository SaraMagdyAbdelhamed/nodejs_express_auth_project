# Express Authentication API

## 🚀 Project Vision

A robust and secure authentication API built with Express.js that provides comprehensive user management functionality. This project serves as a foundation for applications requiring user registration, authentication, email verification, and password management with enterprise-level security practices.

## ✨ Key Features

### Authentication & Authorization
- **User Registration** - Secure user account creation with validation
- **User Login** - JWT-based authentication system
- **Password Management** - Change password functionality with verification
- **Secure Logout** - Token invalidation and session cleanup

### Email Verification System
- **Email Verification** - Send verification codes to user emails
- **Account Verification** - Verify user accounts using email codes
- **Verification Status Tracking** - Monitor user verification status

### Password Recovery
- **Forget Password** - Initiate password reset process
- **Reset Password** - Secure password reset with verification codes
- **Code Validation** - Time-limited verification codes for security

### Security Features
- **Password Hashing** - Bcrypt encryption for secure password storage
- **JWT Tokens** - Stateless authentication with JSON Web Tokens
- **Input Validation** - Comprehensive request validation using Joi
- **Security Headers** - Helmet.js for enhanced API security
- **CORS Support** - Cross-origin resource sharing configuration

## 🛠 Technologies Stack

### Backend Framework
- **Node.js** - JavaScript runtime environment
- **Express.js v5.1.0** - Web application framework

### Database
- **MongoDB** - NoSQL database for data persistence
- **Mongoose v8.19.3** - MongoDB object modeling for Node.js

### Security & Authentication
- **bcryptjs v3.0.3** - Password hashing library
- **jsonwebtoken v9.0.2** - JWT implementation
- **helmet v8.1.0** - Security middleware for Express
- **cors v2.8.5** - Cross-Origin Resource Sharing

### Validation & Utilities
- **joi v18.0.1** - Object schema validation
- **nodemailer v7.0.10** - Email sending functionality
- **cookie-parser v1.4.7** - Cookie parsing middleware
- **dotenv v17.2.3** - Environment variables management

### Development Tools
- **nodemon v3.1.11** - Development server with auto-restart

## 📁 Project Structure

```
express_project/
├── controllers/
│   └── authController.js      # Authentication logic
├── middlewares/
│   ├── identification.js      # JWT verification middleware
│   ├── sendEmail.js          # Email sending configuration
│   └── validator.js          # Joi validation schemas
├── models/
│   ├── UsersModel.js         # User data model
│   └── PostsModel.js         # Posts data model
├── routers/
│   └── authRouters.js        # Authentication routes
├── utils/
│   └── hashing.js            # Password hashing utilities
├── app.js                    # Main application file
├── package.json              # Dependencies and scripts
└── .env                      # Environment variables
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd express_project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory with the following variables:
   ```env
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/your_database_name
   JWT_SECRET=your_jwt_secret_key
   EMAIL_HOST=your_email_host
   EMAIL_PORT=587
   EMAIL_USER=your_email_username
   EMAIL_PASS=your_email_password
   ```

4. **Database Setup**
   - Ensure MongoDB is running on your system
   - The application will automatically connect to the database specified in `MONGO_URI`

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```
This starts the server with nodemon for automatic restarts on file changes.

### Production Mode
```bash
npm start
```
This starts the server in production mode.

The server will be available at `http://localhost:3000` (or your specified PORT).

## 📚 API Endpoints

### Authentication Routes
All authentication endpoints are prefixed with `/api/auth`

| Method | Endpoint | Description | Authentication Required |
|--------|----------|-------------|------------------------|
| POST | `/register` | Register a new user | No |
| POST | `/login` | User login | No |
| POST | `/signout` | User logout | Yes |
| POST | `/forget-password` | Initiate password reset | No |
| POST | `/reset-password` | Reset password with code | No |
| PATCH | `/change-password` | Change user password | Yes |
| PATCH | `/send-verification-code` | Send email verification code | Yes |
| PATCH | `/verify-email` | Verify email with code | Yes |

### Request/Response Examples

#### User Registration
```json
POST /api/auth/register
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

#### User Login
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

## 🔒 Security Features

### Password Requirements
- Minimum 8 characters
- At least one lowercase letter
- At least one uppercase letter
- At least one number
- At least one special character (!@#$%^&*)

### JWT Authentication
- Tokens are used for protected routes
- Tokens are stored in HTTP-only cookies
- Automatic token validation middleware

### Data Validation
- All inputs are validated using Joi schemas
- Comprehensive error messages for validation failures
- SQL injection and XSS protection

## 🏗 Build & Deployment

### Building for Production
The application is ready for production deployment. Ensure all environment variables are properly configured for your production environment.

### Deployment Checklist
- [ ] Set production environment variables
- [ ] Configure production MongoDB connection
- [ ] Set up email service credentials
- [ ] Configure proper CORS origins
- [ ] Set secure JWT secret
- [ ] Enable HTTPS in production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions, please open an issue in the repository or contact the development team.

---

**Built with ❤️ using Node.js and Express.js**
