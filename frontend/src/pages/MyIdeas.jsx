import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import StatusBadge from "../components/StatusBadge";
import api from "../api/axios";

const MyIdeas = () => {
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [viewIdea, setViewIdea] = useState(null);

  useEffect(() => {
    api
      .get("/ideas/mine")
      .then((res) => setIdeas(res.data.data))
      .catch((err) => setError(err.response?.data?.message || "Failed to load your ideas"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout role="student" title="My Ideas" subtitle="Track the status of everything you've submitted">
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="panel">
        {loading ? (
          <div className="text-muted-ias">Loading...</div>
        ) : ideas.length === 0 ? (
          <div className="empty-state">
            You haven't submitted any ideas yet.
            <br />
            <Link to="/student/submit-idea" className="btn btn-coral mt-3">
              Submit New Idea
            </Link>
          </div>
        ) : (
          <table className="ias-table">
            <thead>
              <tr>
                <th>Idea Title</th>
                <th>Domain</th>
                <th>Status</th>
                <th>Date Submitted</th>
                <th style={{ width: 90 }}></th>
              </tr>
            </thead>
            <tbody>
              {ideas.map((idea) => (
                <tr key={idea._id}>
                  <td style={{ fontWeight: 600 }}>{idea.title}</td>
                  <td>{idea.domain}</td>
                  <td>
                    <StatusBadge status={idea.status} />
                  </td>
                  <td>{new Date(idea.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-navy" onClick={() => setViewIdea(idea)}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {viewIdea && (
        <div className="modal d-block" style={{ background: "rgba(22,26,46,0.45)" }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{viewIdea.title}</h5>
                <button type="button" className="btn-close" onClick={() => setViewIdea(null)}></button>
              </div>
              <div className="modal-body">
                <p className="mb-2"><strong>Domain:</strong> {viewIdea.domain}</p>
                <p className="mb-2"><strong>Description:</strong> {viewIdea.description}</p>
                {viewIdea.technologyUsed && (
                  <p className="mb-2"><strong>Technology Used:</strong> {viewIdea.technologyUsed}</p>
                )}
                {viewIdea.problemStatement && (
                  <p className="mb-2"><strong>Problem Statement:</strong> {viewIdea.problemStatement}</p>
                )}
                {viewIdea.proposedSolution && (
                  <p className="mb-2"><strong>Proposed Solution:</strong> {viewIdea.proposedSolution}</p>
                )}
                <p className="mb-2">
                  <strong>Status:</strong> <StatusBadge status={viewIdea.status} />
                </p>
                {viewIdea.status === "Rejected" && (
                  <div className="alert alert-danger mb-0">
                    <strong>Rejection Reason:</strong> {viewIdea.rejectionReason}
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button className="btn btn-outline-navy" onClick={() => setViewIdea(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default MyIdeas;
