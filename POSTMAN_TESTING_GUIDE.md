# Postman Testing Guide for Express Authentication API

## 📋 Overview

This guide provides comprehensive instructions for testing the Express Authentication API using Postman collections. The collection includes all endpoints with example requests, automated tests, and error scenarios.

## 📁 Files Included

- `Express_Auth_API.postman_collection.json` - Main collection with all API endpoints
- `Express_Auth_Environment.postman_environment.json` - Environment variables for testing
- `POSTMAN_TESTING_GUIDE.md` - This testing guide

## 🚀 Setup Instructions

### 1. Import Collection and Environment

1. **Open Postman**
2. **Import Collection:**
   - Click "Import" button
   - Select `Express_Auth_API.postman_collection.json`
   - Click "Import"

3. **Import Environment:**
   - Click "Import" button
   - Select `Express_Auth_Environment.postman_environment.json`
   - Click "Import"

4. **Select Environment:**
   - Click the environment dropdown (top right)
   - Select "Express Auth API Environment"

### 2. Start Your Server

Ensure your Express server is running:
```bash
npm run dev
# or
npm start
```

Server should be running on `http://localhost:3000`

## 📚 Collection Structure

### 🔐 Authentication Folder
- **Register User** - Create new user account
- **Login User** - Authenticate and get JWT token
- **Signout User** - Logout and clear session

### ✉️ Email Verification Folder
- **Send Verification Code** - Send email verification code
- **Verify Email** - Verify email with received code

### 🔑 Password Management Folder
- **Change Password** - Change password for authenticated user
- **Send Forgot Password Code** - Send password reset code
- **Verify Forgot Password Code** - Reset password with code
- **Forget Password (Legacy)** - Legacy forget password endpoint
- **Reset Password (Legacy)** - Legacy reset password endpoint

### ❌ Error Testing Folder
- **Register - Invalid Email** - Test email validation
- **Register - Weak Password** - Test password strength validation
- **Login - Wrong Credentials** - Test authentication failure
- **Unauthorized Access - No Token** - Test protected route access

## 🧪 Testing Workflow

### Step 1: User Registration
1. Run **"Register User"** request
2. ✅ Verify status code 201
3. ✅ Check response contains user data
4. Note: User will be unverified initially

### Step 2: User Login
1. Run **"Login User"** request
2. ✅ Verify status code 200
3. ✅ Check JWT token is set in cookies
4. 🔄 Token automatically saved for authenticated requests

### Step 3: Email Verification (Optional)
1. Run **"Send Verification Code"** request
2. ✅ Verify verification code sent
3. Check your email or logs for the code
4. Run **"Verify Email"** with the received code
5. ✅ Verify email is now verified

### Step 4: Password Management
1. **Change Password:**
   - Run **"Change Password"** request
   - ✅ Verify password changed successfully

2. **Forgot Password Flow:**
   - Run **"Send Forgot Password Code"**
   - Check email/logs for reset code
   - Run **"Verify Forgot Password Code"** with code
   - ✅ Verify password reset successful

### Step 5: Logout
1. Run **"Signout User"** request
2. ✅ Verify session cleared
3. 🔄 Try accessing protected routes (should fail)

## 🔧 Environment Variables

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `baseUrl` | API base URL | `http://localhost:3000` |
| `authToken` | JWT token (auto-set) | Empty |
| `testEmail` | Test user email | `john.doe@example.com` |
| `testPassword` | Test user password | `SecurePass123!` |
| `testUsername` | Test username | `johndoe` |
| `verificationCode` | Sample verification code | `123456` |
| `newPassword` | New password for testing | `NewSecurePass456!` |

## 📝 Request Examples

### Registration Request
```json
{
  "username": "johndoe",
  "email": "john.doe@example.com",
  "password": "SecurePass123!"
}
```

### Login Request
```json
{
  "email": "john.doe@example.com",
  "password": "SecurePass123!"
}
```

### Change Password Request
```json
{
  "oldPassword": "SecurePass123!",
  "newPassword": "NewSecurePass456!",
  "confirmNewPassword": "NewSecurePass456!"
}
```

### Email Verification Request
```json
{
  "email": "john.doe@example.com",
  "code": "123456"
}
```

### Password Reset Request
```json
{
  "email": "john.doe@example.com",
  "code": "123456",
  "newPassword": "ResetPass789!",
  "confirmNewPassword": "ResetPass789!"
}
```

## ✅ Automated Tests

Each request includes automated tests that verify:

### Success Scenarios
- ✅ Correct HTTP status codes
- ✅ Response structure validation
- ✅ Success flags in responses
- ✅ Required fields presence
- ✅ Token handling for authentication

### Error Scenarios
- ❌ Invalid input validation
- ❌ Authentication failures
- ❌ Unauthorized access attempts
- ❌ Weak password detection
- ❌ Invalid email format

## 🔍 Test Results Interpretation

### Green Tests ✅
- All validations passed
- API working as expected
- Response format correct

### Red Tests ❌
- Validation failed
- Check request data
- Verify server is running
- Check environment variables

## 🛠 Troubleshooting

### Common Issues

1. **Server Not Running**
   - Error: `ECONNREFUSED`
   - Solution: Start your Express server

2. **Wrong Base URL**
   - Error: Connection timeout
   - Solution: Update `baseUrl` in environment

3. **Authentication Failures**
   - Error: 401 Unauthorized
   - Solution: Login first to get valid token

4. **Validation Errors**
   - Error: 401 with validation message
   - Solution: Check request body format

5. **Database Connection Issues**
   - Error: 500 Server Error
   - Solution: Ensure MongoDB is running

### Debug Steps
1. Check Postman Console for detailed logs
2. Verify environment variables are set
3. Check server logs for error messages
4. Ensure all required fields are provided
5. Verify password meets strength requirements

## 📊 Test Coverage

The collection covers:
- ✅ All authentication endpoints
- ✅ Input validation scenarios
- ✅ Success and error responses
- ✅ JWT token handling
- ✅ Email verification flow
- ✅ Password management
- ✅ Security validations
- ✅ Unauthorized access prevention

## 🔄 Continuous Testing

### Running All Tests
1. Select the collection
2. Click "Run" button
3. Configure test run settings
4. Click "Run Express Authentication API"
5. Review test results summary

### Automated Test Reports
- View detailed test results
- Export results for documentation
- Monitor API health over time
- Track regression issues

## 📈 Performance Testing

For load testing:
1. Use Postman's built-in runner
2. Set iterations and delay
3. Monitor response times
4. Check for memory leaks
5. Validate under concurrent users

---

**Happy Testing! 🚀**

For issues or questions, refer to the main project README or create an issue in the repository.
