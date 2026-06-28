const Idea = require("../models/Idea");
const Student = require("../models/Student");

// @desc Student submits a new idea
// @route POST /api/ideas
const createIdea = async (req, res, next) => {
  try {
    const { title, description, domain, technologyUsed, problemStatement, proposedSolution } = req.body;

    if (!title || !description || !domain) {
      res.status(400);
      throw new Error("Title, description and domain are required");
    }

    const student = await Student.findById(req.user.id);
    if (!student) {
      res.status(404);
      throw new Error("Student profile not found");
    }

    const idea = await Idea.create({
      title,
      description,
      domain,
      technologyUsed,
      problemStatement,
      proposedSolution,
      submittedBy: student._id,
      department: student.department,
      status: "Pending",
    });

    res.status(201).json({ success: true, data: idea });
  } catch (error) {
    next(error);
  }
};

// @desc Admin views all ideas
// @route GET /api/ideas
const getIdeas = async (req, res, next) => {
  try {
    const { status, domain, department } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (domain) filter.domain = domain;
    if (department) filter.department = department;

    const ideas = await Idea.find(filter)
      .populate("submittedBy", "name email")
      .populate("department", "name code")
      .sort({ createdAt: -1 });

    res.json({ success: true, count: ideas.length, data: ideas });
  } catch (error) {
    next(error);
  }
};

// @desc Get single idea
// @route GET /api/ideas/:id
const getIdea = async (req, res, next) => {
  try {
    const idea = await Idea.findById(req.params.id)
      .populate("submittedBy", "name email")
      .populate("department", "name code");
    if (!idea) {
      res.status(404);
      throw new Error("Idea not found");
    }
    res.json({ success: true, data: idea });
  } catch (error) {
    next(error);
  }
};

// @desc Student views their own ideas
// @route GET /api/ideas/student/:studentId
// @route GET /api/ideas/mine
const getStudentIdeas = async (req, res, next) => {
  try {
    const studentId = req.params.studentId || req.user.id;

    // Students may only view their own ideas
    if (req.user.role === "student" && studentId !== req.user.id) {
      res.status(403);
      throw new Error("You can only view your own ideas");
    }

    const ideas = await Idea.find({ submittedBy: studentId })
      .populate("department", "name code")
      .sort({ createdAt: -1 });

    res.json({ success: true, count: ideas.length, data: ideas });
  } catch (error) {
    next(error);
  }
};

// @desc Admin approves an idea
// @route PUT /api/ideas/:id/approve
const approveIdea = async (req, res, next) => {
  try {
    const idea = await Idea.findById(req.params.id);
    if (!idea) {
      res.status(404);
      throw new Error("Idea not found");
    }
    idea.status = "Approved";
    idea.rejectionReason = "";
    await idea.save();
    res.json({ success: true, data: idea });
  } catch (error) {
    next(error);
  }
};

// @desc Admin rejects an idea (rejection reason mandatory)
// @route PUT /api/ideas/:id/reject
const rejectIdea = async (req, res, next) => {
  try {
    const { rejectionReason } = req.body;
    if (!rejectionReason || !rejectionReason.trim()) {
      res.status(400);
      throw new Error("Rejection reason is required");
    }

    const idea = await Idea.findById(req.params.id);
    if (!idea) {
      res.status(404);
      throw new Error("Idea not found");
    }

    idea.status = "Rejected";
    idea.rejectionReason = rejectionReason.trim();
    await idea.save();
    res.json({ success: true, data: idea });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createIdea,
  getIdeas,
  getIdea,
  getStudentIdeas,
  approveIdea,
  rejectIdea,
};
