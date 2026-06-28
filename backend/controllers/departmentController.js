const Department = require("../models/Department");
const Student = require("../models/Student");

// @desc Get all departments
// @route GET /api/departments
const getDepartments = async (req, res, next) => {
  try {
    const departments = await Department.find().sort({ createdAt: -1 });
    res.json({ success: true, count: departments.length, data: departments });
  } catch (error) {
    next(error);
  }
};

// @desc Get single department
// @route GET /api/departments/:id
const getDepartment = async (req, res, next) => {
  try {
    const department = await Department.findById(req.params.id);
    if (!department) {
      res.status(404);
      throw new Error("Department not found");
    }
    res.json({ success: true, data: department });
  } catch (error) {
    next(error);
  }
};

// @desc Create department
// @route POST /api/departments
const createDepartment = async (req, res, next) => {
  try {
    const { name, code } = req.body;
    if (!name || !code) {
      res.status(400);
      throw new Error("Department name and code are required");
    }
    const department = await Department.create({ name, code });
    res.status(201).json({ success: true, data: department });
  } catch (error) {
    next(error);
  }
};

// @desc Update department
// @route PUT /api/departments/:id
const updateDepartment = async (req, res, next) => {
  try {
    const department = await Department.findById(req.params.id);
    if (!department) {
      res.status(404);
      throw new Error("Department not found");
    }
    department.name = req.body.name ?? department.name;
    department.code = req.body.code ?? department.code;
    await department.save();
    res.json({ success: true, data: department });
  } catch (error) {
    next(error);
  }
};

// @desc Delete department
// @route DELETE /api/departments/:id
const deleteDepartment = async (req, res, next) => {
  try {
    const department = await Department.findById(req.params.id);
    if (!department) {
      res.status(404);
      throw new Error("Department not found");
    }

    const studentCount = await Student.countDocuments({ department: department._id });
    if (studentCount > 0) {
      res.status(400);
      throw new Error("Cannot delete department with students assigned to it");
    }

    await department.deleteOne();
    res.json({ success: true, message: "Department deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDepartments,
  getDepartment,
  createDepartment,
  updateDepartment,
  deleteDepartment,
};
