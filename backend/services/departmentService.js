const Department = require('../models/Department');

const findAllDepartments = async () => {
  return await Department.find();
};

const findDepartmentById = async (departmentId) => {
  const department = await Department.findById(departmentId);
  if (!department) {
    throw new Error('Department not found');
  }
  return department;
};

const addDepartment = async (departmentData) => {
  const department = new Department(departmentData);
  await department.save();
  return department;
};

const updateDepartment = async (departmentId, updateData) => {
  const department = await Department.findByIdAndUpdate(
    departmentId,
    updateData,
    { new: true, runValidators: true }
  );
  if (!department) {
    throw new Error('Department not found');
  }
  return department;
};

const deleteDepartment = async (departmentId) => {
  const department = await Department.findByIdAndDelete(departmentId);
  if (!department) {
    throw new Error('Department not found');
  }
  return department;
};

module.exports = {
  findAllDepartments,
  findDepartmentById,
  addDepartment,
  updateDepartment,
  deleteDepartment
};
