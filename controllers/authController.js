const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/UsersModel');
const { registerSchema, loginSchema, changePasswordSchema, forgetPasswordSchema, verifyForgotPasswordCodeSchema} = require('../middlewares/validator');
const { doHash } = require('../utils/hashing');   
const { compareHash , createHmacHash } = require('../utils/hashing');
const { transport } = require('../middlewares/sendEmail');
// Register Controller

exports.register = async (req, res) => {
  try {
    
    const {error , value} = registerSchema.validate(req.body);
 
    if(error){
      return res.status(401).json({success:false , message: error.details[0].message});
    }
    const { username, email, password } = req.body;
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success:false , message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await doHash(password, 12);

    // Create new user
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });

    await newUser.save();
    newUser.password = undefined; // Remove password from response
    res.status(201).json({ success:true , message: 'User registered successfully' , user: newUser });
  } catch (error) {
    res.status(500).json({success:false ,  message: 'Server error' });
  }
}

// Login Controller
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const {error , value} = loginSchema.validate(req.body);
    if(error){
      return res.status(401).json({success:false , message: error.details[0].message});
    }
    // Find user by email
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success:false , message: 'Invalid credentials' });
    }

    // Compare password
    const isMatch = await compareHash(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success:false , message: 'Invalid credentials' });
    }

    // Create JWT token
    const token = jwt.sign({ 
      userId: user._id ,
      email: user.email , 
      username: user.username,
      verified: user.verified
    }, process.env.JWT_SECRET, {
      expiresIn: '24h',
    });
    res.cookie('Authorization', 'Bearer ' + token, { 
      expires: new Date(Date.now() + 8 * 3600000), 
      httpOnly: process.env.NODE_ENV === 'production', 
      secure: process.env.NODE_ENV === 'production', 
      sameSite: 'Strict' 
    });
    res.status(200).json({ success:true , token : token});
  } catch (error) {
    res.status(500).json({ success:false , message: 'Server error' });
  }
}   

//signout Controller
exports.signout = async (req, res) => {
  res.clearCookie('Authorization');
  res.status(200).json({ success:true , message: 'Signout successful' });
}

//sendForgotPasswordCode
exports.sendForgotPasswordCode = async (req, res) => {
  const { email } = req.body;
  try {
    const {error , value} = forgetPasswordSchema.validate(req.body);
    if(error){
      return res.status(401).json({success:false , message: error.details[0].message});
    }
    const existingUser = await User.findOne({ email });
     if (!existingUser) {
      return res.status(401).json({ success:false , message: 'Invalid User' });
    }
    if(existingUser.verified){
      return res.status(400).json({ sucess:false, message: "User Already verified!"});
    }
    const codeValue = Math.floor(Math.random() * 1000000 ).toString();

    let info = await transport.sendMail({
      from : process.env.NODE_CODE_SENDING_EMAIL_ADDRESS,
      to : existingUser.email,
      subject : "Verification Code",
      html : '<h1> Hello </h1> ' + existingUser.username + '</n> <p> please use this code to verify your email ' + codeValue + '</p>'
    })

    if(info.accepted[0] === existingUser.email)
    {
      const hashedCode =  createHmacHash(codeValue, process.env.HMAC_SECRET);
      existingUser.forgetPasswordCode = hashedCode;
      existingUser.forgetPasswordCodeExpiry = Date.now() + 10 * 60 * 1000; // 10 minutes from now
      existingUser.forgetPasswordCodeValidated = false;
      await existingUser.save();
      return res.status(200).json({ success:true , message: 'Verification code sent to email' }); 
    }
    return res.status(500).json({ success:false , message: 'Error sending email' });
   } catch (error) {
      res.status(500).json({ success:false , message: 'Server error' });
   }
}

//verifyForgetPasswordCode
exports.verifyForgetPasswordCode = async (req, res) => {
  const { email , code, newPassword, confirmNewPassword } = req.body;
  try {
    const {error , value} = verifyForgotPasswordCodeSchema.validate(req.body);
    if(error){
      return res.status(401).json({success:false , message: error.details[0].message});
    }
    const existingUser = await User.findOne({ email });
     if (!existingUser) {
      return res.status(401).json({ success:false , message: 'Invalid User' });
    }
    if(existingUser.verified){
      return res.status(400).json({ sucess:false, message: "User Already verified!"});
    }
    if(existingUser.forgetPasswordCodeValidated){
      return res.status(400).json({ sucess:false, message: "Code Already validated!"});
    }
    if (existingUser.forgetPasswordCodeExpiry < Date.now()) {
      return res.status(400).json({ success:false , message: 'Verification code expired' });
    }
    const hashedCode =  createHmacHash(code, process.env.HMAC_SECRET);
    if (hashedCode !== existingUser.forgetPasswordCode) {
      return res.status(400).json({ success:false , message: 'Invalid verification code' });
    }
    existingUser.forgetPasswordCodeValidated = true;
    existingUser.forgetPasswordCode = undefined;
    existingUser.forgetPasswordCodeExpiry = undefined;
    if(newPassword !== confirmNewPassword){
      return res.status(400).json({ success:false , message: 'New password and confirm password do not match' });
    }
    const hashedPassword = await doHash(newPassword, 12);
    existingUser.password = hashedPassword;
    await existingUser.save();
    return res.status(200).json({ success:true , message: 'Password changed successfully' }); 
  } catch (error) {
    res.status(500).json({ success:false , message: 'Server error' });
  }
}

//change Password Controller
exports.changePassword = async (req, res) => {
  const { userId , verified } = req.user;
  if(!verified){
    return res.status(401).json({ success:false , message: 'Please verify your email to change password' });
  }
  const {error , value} = changePasswordSchema.validate(req.body);
 
  if(error){
    return res.status(401).json({success:false , message: error.details[0].message});
  }
  const { oldPassword , newPassword , confirmNewPassword } = req.body;
  try {
    const user = await User.findById(userId).select('+password');
    if (!user) {
      return res.status(401).json({ success:false , message: 'Invalid User' });
    }
    const isMatch = await compareHash(oldPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({ success:false , message: 'Old password is incorrect' });
    }
    if(newPassword !== confirmNewPassword){
      return res.status(400).json({ success:false , message: 'New password and confirm password do not match' });
    }
    const hashedPassword = await doHash(newPassword, 12);
    user.password = hashedPassword;
    await user.save();
    res.status(200).json({ success:true , message: 'Password changed successfully' });
  } catch (error) {
    res.status(500).json({ success:false , message: 'Server error' });
  } 
}

//verify Email
exports.sendVerificationCode = async (req, res) => {
  
  const {email} = req.body;
   try {
    const existingUser = await User.findOne({ email });
     if (!existingUser) {
      return res.status(401).json({ success:false , message: 'Invalid User' });
    }
    if(existingUser.verified){
      return res.status(400).json({ sucess:false, message: "User Already verified!"});
    }
    const codeValue = Math.floor(Math.random() * 1000000 ).toString();

    let info = await transport.sendMail({
      from : process.env.NODE_CODE_SENDING_EMAIL_ADDRESS,
      to : existingUser.email,
      subject : "Verification Code",
      html : '<h1> Hello </h1> ' + existingUser.username + '</n> <p> please use this code to verify your email ' + codeValue + '</p>'
    })

    if(info.accepted[0] === existingUser.email)
    {
      const hashedCode =  createHmacHash(codeValue, process.env.HMAC_SECRET);
      existingUser.verificationCode = hashedCode;
      existingUser.verificationCodeExpiry = Date.now() + 10 * 60 * 1000; // 10 minutes from now
      existingUser.verificationCodeValidated = false;
      await existingUser.save();
      return res.status(200).json({ success:true , message: 'Verification code sent to email' }); 
    }
    return res.status(500).json({ success:false , message: 'Error sending email' });
   } catch (error) {
      res.status(500).json({ success:false , message: 'Server error' });
   }
}

exports.verifyEmail = async (req, res) => {
  const { email , code } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success:false , message: 'Invalid User' });
    }
    if(user.verified){
      return res.status(400).json({ sucess:false, message: "User Already verified!"});
    }
    if(user.verificationCodeValidated){
      return res.status(400).json({ sucess:false, message: "Code Already validated!"});
    }
    //check code expiry not passs 10 minutes
    if (user.verificationCodeExpiry < Date.now()) {
      return res.status(400).json({ success:false , message: 'Verification code expired' });
    }
    const hashedCode =  createHmacHash(code, process.env.HMAC_SECRET);
    if (hashedCode !== user.verificationCode) {
      return res.status(400).json({ success:false , message: 'Invalid verification code' });
    }
    user.verified = true;
    user.verificationCodeValidated = true;
    user.verificationCode = undefined;
    user.verificationCodeExpiry = undefined;
    await user.save();
    res.status(200).json({ success:true , message: 'Email verified successfully' });
  } catch (error) {
    res.status(500).json({ success:false , message: 'Server error' });
  }
}

