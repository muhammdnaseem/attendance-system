const Student = require('../models/Student');
const Lecturer = require('../models/Lecturer');
const Admin = require('../models/Admin');
const { hashPassword } = require('../utils/password');
const crypto = require('crypto');

const generatePassword = () => {
  return crypto.randomBytes(8).toString('hex');
};

const registerStudent = async (studentData) => {
  const plainPassword = studentData.password && String(studentData.password).trim()
    ? String(studentData.password).trim()
    : generatePassword();
  const hashedPassword = await hashPassword(plainPassword);
  const { password: _p, ...rest } = studentData;

  const student = new Student({
    ...rest,
    userName: studentData.regNumber || studentData.userName,
    password: hashedPassword,
    role: 'ROLE_STUDENT'
  });

  await student.save();
  return { Student: student, password: plainPassword };
};

const registerLecturer = async (lecturerData) => {
  const plainPassword = lecturerData.password && String(lecturerData.password).trim()
    ? String(lecturerData.password).trim()
    : generatePassword();
  const hashedPassword = await hashPassword(plainPassword);
  const { password: _p, ...rest } = lecturerData;

  const lecturer = new Lecturer({
    ...rest,
    password: hashedPassword,
    role: 'ROLE_LECTURER'
  });

  await lecturer.save();
  return { Lecturer: lecturer, password: plainPassword };
};

const registerAdmin = async (adminData) => {
  const password = generatePassword();
  const hashedPassword = await hashPassword(password);

  const admin = new Admin({
    ...adminData,
    password: hashedPassword,
    role: 'ROLE_ADMIN'
  });

  await admin.save();
  return { Admin: admin, password };
};

const getAllStudents = async () => {
  return await Student.find().select('-password');
};

module.exports = {
  registerStudent,
  registerLecturer,
  registerAdmin,
  getAllStudents
};
