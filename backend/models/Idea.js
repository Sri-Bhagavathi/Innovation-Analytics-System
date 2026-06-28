const mongoose = require("mongoose");

const ideaSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    domain: {
      type: String,
      required: true,
      enum: ["AI", "IoT", "Web Development", "Embedded Systems", "Data Science", "Cybersecurity"],
    },
    technologyUsed: { type: String, default: "" },
    problemStatement: { type: String, default: "" },
    proposedSolution: { type: String, default: "" },
    submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Department", required: true },
    status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" },
    rejectionReason: { type: String, default: "" },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" } }
);

module.exports = mongoose.model("Idea", ideaSchema);
