const Student = require("../models/Student");
const Department = require("../models/Department");
const Idea = require("../models/Idea");

// @desc Get admin dashboard statistics + domain distribution
// @route GET /api/dashboard/stats
const getDashboardStats = async (req, res, next) => {
  try {
    const [totalStudents, totalDepartments, totalIdeas, pendingIdeas, approvedIdeas, rejectedIdeas] =
      await Promise.all([
        Student.countDocuments(),
        Department.countDocuments(),
        Idea.countDocuments(),
        Idea.countDocuments({ status: "Pending" }),
        Idea.countDocuments({ status: "Approved" }),
        Idea.countDocuments({ status: "Rejected" }),
      ]);

    const domainAgg = await Idea.aggregate([
      { $group: { _id: "$domain", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    const domains = ["AI", "IoT", "Web Development", "Embedded Systems", "Data Science", "Cybersecurity"];
    const domainDistribution = domains.map((domain) => {
      const found = domainAgg.find((d) => d._id === domain);
      return { domain, count: found ? found.count : 0 };
    });

    res.json({
      success: true,
      data: {
        totalStudents,
        totalDepartments,
        totalIdeas,
        pendingIdeas,
        approvedIdeas,
        rejectedIdeas,
        domainDistribution,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardStats };
