import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import StatusBadge from "../components/StatusBadge";
import api from "../api/axios";

const Ideas = () => {
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [rejectTarget, setRejectTarget] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [rejectError, setRejectError] = useState("");
  const [viewIdea, setViewIdea] = useState(null);

  const loadIdeas = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/ideas", { params: statusFilter ? { status: statusFilter } : {} });
      setIdeas(data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load ideas");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIdeas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleApprove = async (idea) => {
    try {
      await api.put(`/ideas/${idea._id}/approve`);
      loadIdeas();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to approve idea");
    }
  };

  const handleReject = async (e) => {
    e.preventDefault();
    setRejectError("");
    if (!rejectionReason.trim()) {
      setRejectError("Rejection reason is required");
      return;
    }
    try {
      await api.put(`/ideas/${rejectTarget._id}/reject`, { rejectionReason });
      setRejectTarget(null);
      setRejectionReason("");
      loadIdeas();
    } catch (err) {
      setRejectError(err.response?.data?.message || "Failed to reject idea");
    }
  };

  return (
    <DashboardLayout role="admin" title="Ideas" subtitle="Review and decide on submitted ideas">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="text-muted-ias">{ideas.length} idea(s)</div>
        <select
          className="form-select"
          style={{ width: 200 }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All statuses</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="panel">
        {loading ? (
          <div className="text-muted-ias">Loading...</div>
        ) : ideas.length === 0 ? (
          <div className="empty-state">No ideas found for this filter.</div>
        ) : (
          <table className="ias-table">
            <thead>
              <tr>
                <th>Idea Title</th>
                <th>Domain</th>
                <th>Submitted By</th>
                <th>Department</th>
                <th>Status</th>
                <th style={{ width: 220 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {ideas.map((idea) => (
                <tr key={idea._id}>
                  <td style={{ fontWeight: 600, cursor: "pointer" }} onClick={() => setViewIdea(idea)}>
                    {idea.title}
                  </td>
                  <td>{idea.domain}</td>
                  <td>{idea.submittedBy?.name || "—"}</td>
                  <td>{idea.department?.code || "—"}</td>
                  <td>
                    <StatusBadge status={idea.status} />
                  </td>
                  <td>
                    <button className="btn btn-sm btn-outline-navy me-2" onClick={() => setViewIdea(idea)}>
                      View
                    </button>
                    {idea.status === "Pending" && (
                      <>
                        <button
                          className="btn btn-sm btn-coral me-2"
                          onClick={() => handleApprove(idea)}
                        >
                          Approve
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => {
                            setRejectTarget(idea);
                            setRejectionReason("");
                            setRejectError("");
                          }}
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* View idea modal */}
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
                <p className="mb-2"><strong>Status:</strong> <StatusBadge status={viewIdea.status} /></p>
                {viewIdea.status === "Rejected" && (
                  <p className="mb-0"><strong>Rejection Reason:</strong> {viewIdea.rejectionReason}</p>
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

      {/* Reject reason modal */}
      {rejectTarget && (
        <div className="modal d-block" style={{ background: "rgba(22,26,46,0.45)" }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <form onSubmit={handleReject}>
                <div className="modal-header">
                  <h5 className="modal-title">Reject "{rejectTarget.title}"</h5>
                  <button type="button" className="btn-close" onClick={() => setRejectTarget(null)}></button>
                </div>
                <div className="modal-body">
                  {rejectError && <div className="alert alert-danger py-2">{rejectError}</div>}
                  <label className="form-label">Rejection Reason (required)</label>
                  <textarea
                    className="form-control"
                    rows={4}
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Explain why this idea is being rejected..."
                    required
                  />
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-outline-navy" onClick={() => setRejectTarget(null)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-danger">
                    Confirm Rejection
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Ideas;
