const express = require("express");
const {
  createIdea,
  getIdeas,
  getIdea,
  getStudentIdeas,
  approveIdea,
  rejectIdea,
} = require("../controllers/ideaController");
const { protect, requireRole } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, requireRole("student"), createIdea);
router.get("/", protect, requireRole("admin"), getIdeas);
router.get("/mine", protect, requireRole("student"), getStudentIdeas);
router.get("/student/:studentId", protect, requireRole("admin", "student"), getStudentIdeas);
router.get("/:id", protect, requireRole("admin", "student"), getIdea);
router.put("/:id/approve", protect, requireRole("admin"), approveIdea);
router.put("/:id/reject", protect, requireRole("admin"), rejectIdea);

module.exports = router;
