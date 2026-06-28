const express = require("express");
const {
  getDepartments,
  getDepartment,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} = require("../controllers/departmentController");
const { protect, requireRole } = require("../middleware/authMiddleware");

const router = express.Router();

// Admin manages departments; students can list them (e.g. for signup dropdown) without auth
router.get("/", getDepartments);
router.get("/:id", getDepartment);
router.post("/", protect, requireRole("admin"), createDepartment);
router.put("/:id", protect, requireRole("admin"), updateDepartment);
router.delete("/:id", protect, requireRole("admin"), deleteDepartment);

module.exports = router;
