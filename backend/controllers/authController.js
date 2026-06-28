const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const Student = require("../models/Student");
const Department = require("../models/Department");

const generateToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

// @desc Register a new admin
// @route POST /api/auth/admin/signup
const adminSignup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      res.status(400);
      throw new Error("Name, email and password are required");
    }

    const existing = await Admin.findOne({ email: email.toLowerCase() });
    if (existing) {
      res.status(400);
      throw new Error("An admin with this email already exists");
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const admin = await Admin.create({ name, email, password: hashedPassword });

    res.status(201).json({
      success: true,
      token: generateToken(admin._id, "admin"),
      user: { id: admin._id, name: admin.name, email: admin.email, role: "admin" },
    });
  } catch (error) {
    next(error);
  }
};

// @desc Login admin
// @route POST /api/auth/admin/login
const adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400);
      throw new Error("Email and password are required");
    }

    const admin = await Admin.findOne({ email: email.toLowerCase() });
    if (!admin || !(await bcrypt.compare(password, admin.password))) {
      res.status(401);
      throw new Error("Invalid email or password");
    }

    res.json({
      success: true,
      token: generateToken(admin._id, "admin"),
      user: { id: admin._id, name: admin.name, email: admin.email, role: "admin" },
    });
  } catch (error) {
    next(error);
  }
};

// @desc Register a new student
// @route POST /api/auth/student/signup
const studentSignup = async (req, res, next) => {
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

    const populated = await student.populate("department");

    res.status(201).json({
      success: true,
      token: generateToken(student._id, "student"),
      user: {
        id: student._id,
        name: student.name,
        email: student.email,
        department: populated.department,
        year: student.year,
        semester: student.semester,
        role: "student",
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc Login student
// @route POST /api/auth/student/login
const studentLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400);
      throw new Error("Email and password are required");
    }

    const student = await Student.findOne({ email: email.toLowerCase() }).populate("department");
    if (!student || !(await bcrypt.compare(password, student.password))) {
      res.status(401);
      throw new Error("Invalid email or password");
    }

    res.json({
      success: true,
      token: generateToken(student._id, "student"),
      user: {
        id: student._id,
        name: student.name,
        email: student.email,
        department: student.department,
        year: student.year,
        semester: student.semester,
        role: "student",
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { adminSignup, adminLogin, studentSignup, studentLogin };
