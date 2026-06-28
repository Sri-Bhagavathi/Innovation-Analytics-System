const bcrypt = require("bcryptjs");
const Student = require("../models/Student");
const Department = require("../models/Department");

// @desc Get all students (admin)
// @route GET /api/students
const getStudents = async (req, res, next) => {
  try {
    const students = await Student.find().select("-password").populate("department").sort({ createdAt: -1 });
    res.json({ success: true, count: students.length, data: students });
  } catch (error) {
    next(error);
  }
};

// @desc Get single student
// @route GET /api/students/:id
const getStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id).select("-password").populate("department");
    if (!student) {
      res.status(404);
      throw new Error("Student not found");
    }
    res.json({ success: true, data: student });
  } catch (error) {
    next(error);
  }
};

// @desc Get logged-in student's own profile
// @route GET /api/students/me
const getMyProfile = async (req, res, next) => {
  try {
    const student = await Student.findById(req.user.id).select("-password").populate("department");
    if (!student) {
      res.status(404);
      throw new Error("Student profile not found");
    }
    res.json({ success: true, data: student });
  } catch (error) {
    next(error);
  }
};

// @desc Admin adds a student
// @route POST /api/students
const createStudent = async (req, res, next) => {
  try {
    const { name, email, password, department, year, semester } = req.body;
    if (!name || !email || !password || !department || !year || !semester) {
      res.status(400);
      throw new Error("All fields are required");
    }

    const dept = await Department.findById(department);
    if (!dept) {
      res.status(400);
      throw new Error("Selected department does not exist");
    }

    const existing = await Student.findOne({ email: email.toLowerCase() });
    if (existing) {
      res.status(400);
      throw new Error("A student with this email already exists");
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const student = await Student.create({
      name,
      email,
      password: hashedPassword,
      department,
      year,
      semester,
    });

    const populated = await Student.findById(student._id).select("-password").populate("department");
    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    next(error);
  }
};

// @desc Admin updates a student
// @route PUT /api/students/:id
const updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      res.status(404);
      throw new Error("Student not found");
    }

    const { name, email, password, department, year, semester } = req.body;

    if (department) {
      const dept = await Department.findById(department);
      if (!dept) {
        res.status(400);
        throw new Error("Selected department does not exist");
      }
      student.department = department;
    }

    if (name) student.name = name;
    if (email) student.email = email;
    if (year) student.year = year;
    if (semester) student.semester = semester;

    if (password) {
      const salt = await bcrypt.genSalt(10);
      student.password = await bcrypt.hash(password, salt);
    }

    await student.save();

    const populated = await Student.findById(student._id).select("-password").populate("department");
    res.json({ success: true, data: populated });
  } catch (error) {
    next(error);
  }
};

// @desc Admin deletes a student
// @route DELETE /api/students/:id
const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      res.status(404);
      throw new Error("Student not found");
    }
    await student.deleteOne();
    res.json({ success: true, message: "Student deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStudents,
  getStudent,
  getMyProfile,
  createStudent,
  updateStudent,
  deleteStudent,
};
