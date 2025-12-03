const Joi  = require('joi');

// Validation schema for user registration
const registerSchema = Joi.object({
  username: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().required() // Enforce at least one lowercase letter
    .pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})'))
    .messages({
      'string.pattern.base': 'Password must be at least 8 characters long and contain  lowercase letters,  uppercase letters,  numbers, and  special characters (e.g., !@#$%^&*).',
      'any.required': 'Password is required.'
    })
});

// Validation schema for user login
const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

//Validation schema for forget password
const forgetPasswordSchema = Joi.object({
  email: Joi.string().email().required(),
});

//Validation schema for reset password
const resetPasswordSchema = Joi.object({
  email: Joi.string().email().required(),
  code: Joi.string().required(),
  newPassword: Joi.string().required().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})')),
});

//Change Password Schema
const changePasswordSchema = Joi.object({
  oldPassword: Joi.string().min(8).required(),
  newPassword: Joi.string().required().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})')),
  confirmNewPassword: Joi.string().valid(Joi.ref('newPassword')).required().messages({'any.only': 'Confirm password does not match new password.'}),
});

//Validation schema for verify forgot password code
const verifyForgotPasswordCodeSchema = Joi.object({
  email: Joi.string().email().required(),
  code: Joi.string().required(),
  newPassword: Joi.string().required().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})')),
  confirmNewPassword: Joi.string().valid(Joi.ref('newPassword')).required().messages({'any.only': 'Confirm password does not match new password.'}),
}); 




module.exports = {
  registerSchema,
  loginSchema,
  forgetPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
  verifyForgotPasswordCodeSchema
};

