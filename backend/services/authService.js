const Student = require('../models/Student');
const Lecturer = require('../models/Lecturer');
const Admin = require('../models/Admin');
const { comparePassword } = require('../utils/password');
const { generateToken } = require('../utils/jwt');

const authenticateUser = async (userName, password) => {
  // Try to find user in all collections
  let user = await Student.findOne({ userName });
  let role = 'ROLE_STUDENT';

  if (!user) {
    user = await Lecturer.findOne({ userName });
    role = 'ROLE_LECTURER';
  }

  if (!user) {
    user = await Admin.findOne({ userName });
    role = 'ROLE_ADMIN';
  }

  if (!user) {
    throw new Error('Invalid credentials');
  }

  // Check password
  if (!user.password) {
    throw new Error('Password not set. Please contact administrator.');
  }

  const isPasswordValid = await comparePassword(password, user.password);
  if (!isPasswordValid) {
    throw new Error('Invalid credentials');
  }

  const userId = user._id.toString();
  const token = generateToken(userId, role);

  return {
    token,
    role
  };
};

module.exports = {
  authenticateUser
};
