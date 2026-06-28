const express = require("express");
const {
  getStudents,
  getStudent,
  getMyProfile,
  createStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");
const { protect, requireRole } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/me", protect, requireRole("student"), getMyProfile);
router.get("/", protect, requireRole("admin"), getStudents);
router.get("/:id", protect, requireRole("admin"), getStudent);
router.post("/", protect, requireRole("admin"), createStudent);
router.put("/:id", protect, requireRole("admin"), updateStudent);
router.delete("/:id", protect, requireRole("admin"), deleteStudent);

module.exports = router;
