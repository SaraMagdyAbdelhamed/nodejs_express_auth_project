const { hash , compare } = require('bcryptjs');
const { createHmac } = require('crypto');
exports.doHash = (value,saltValue) => {
  return hash(value, saltValue);
};

exports.compareHash =  (password, hashedPassword) => {
  return  compare(password, hashedPassword);
};  

exports.createHmacHash = (value, secret) => {
  return createHmac('sha256', secret)
    .update(value)
    .digest('hex');
};