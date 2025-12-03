const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    select:true
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
    select:false
  },
  verified: {
    type: Boolean,
    default: false,
  },
  verificationCode: {
    type: String,
  },
  verificationCodeExpiry: {
    type: Date,
  },
  verificationCodeValidated: {
    type: Boolean,
    default: false,
  },
  forgetPasswordCode: {
    type: String,
  },
  forgetPasswordCodeExpiry: {
    type: Date,
  },    
  forgetPasswordCodeValidated: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);