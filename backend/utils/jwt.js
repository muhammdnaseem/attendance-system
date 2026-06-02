const jwt = require('jsonwebtoken');

const generateToken = (userId, role) => {
  const payload = {
    userId,
    role
  };

  return jwt.sign(
    payload,
    process.env.JWT_SECRET || 'your-secret-key-change-this-in-production',
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '24h'
    }
  );
};

module.exports = {
  generateToken
};
