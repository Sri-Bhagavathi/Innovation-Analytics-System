import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import api from "../api/axios";

const domains = ["AI", "IoT", "Web Development", "Embedded Systems", "Data Science", "Cybersecurity"];

const emptyForm = {
  title: "",
  description: "",
  domain: "",
  technologyUsed: "",
  problemStatement: "",
  proposedSolution: "",
};

const SubmitIdea = () => {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await api.post("/ideas", form);
      setSuccess(true);
      setForm(emptyForm);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit idea");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout role="student" title="Submit New Idea" subtitle="Share your project idea for review">
      <div className="panel" style={{ maxWidth: 680 }}>
        {success && (
          <div className="alert alert-success d-flex justify-content-between align-items-center">
            <span>Your idea has been submitted and is now pending review.</span>
            <button className="btn btn-sm btn-outline-navy" onClick={() => navigate("/student/my-ideas")}>
              View My Ideas
            </button>
          </div>
        )}
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Idea Title</label>
            <input className="form-control" value={form.title} onChange={update("title")} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Domain</label>
            <select className="form-select" value={form.domain} onChange={update("domain")} required>
              <option value="">Select domain</option>
              {domains.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows={3}
              value={form.description}
              onChange={update("description")}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Technology Used</label>
            <input
              className="form-control"
              value={form.technologyUsed}
              onChange={update("technologyUsed")}
              placeholder="e.g. React, Node.js, TensorFlow"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Problem Statement</label>
            <textarea
              className="form-control"
              rows={2}
              value={form.problemStatement}
              onChange={update("problemStatement")}
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Proposed Solution</label>
            <textarea
              className="form-control"
              rows={2}
              value={form.proposedSolution}
              onChange={update("proposedSolution")}
            />
          </div>

          <button className="btn btn-coral" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Idea"}
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default SubmitIdea;
