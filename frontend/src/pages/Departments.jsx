import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import ConfirmModal from "../components/ConfirmModal";
import api from "../api/axios";

const emptyForm = { name: "", code: "" };

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [formError, setFormError] = useState("");

  const loadDepartments = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/departments");
      setDepartments(data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load departments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setFormError("");
    setShowModal(true);
  };

  const openEdit = (dept) => {
    setEditing(dept);
    setForm({ name: dept.name, code: dept.code });
    setFormError("");
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    try {
      if (editing) {
        await api.put(`/departments/${editing._id}`, form);
      } else {
        await api.post("/departments", form);
      }
      setShowModal(false);
      loadDepartments();
    } catch (err) {
      setFormError(err.response?.data?.message || "Something went wrong");
    }
  };

  const confirmDelete = async () => {
    try {
      await api.delete(`/departments/${deleteTarget._id}`);
      setDeleteTarget(null);
      loadDepartments();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete department");
      setDeleteTarget(null);
    }
  };

  return (
    <DashboardLayout role="admin" title="Departments" subtitle="Manage academic departments">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="text-muted-ias">{departments.length} department(s)</div>
        <button className="btn btn-coral" onClick={openCreate}>
          + Add Department
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="panel">
        {loading ? (
          <div className="text-muted-ias">Loading...</div>
        ) : departments.length === 0 ? (
          <div className="empty-state">No departments yet. Add the first one to get started.</div>
        ) : (
          <table className="ias-table">
            <thead>
              <tr>
                <th>Department Name</th>
                <th>Code</th>
                <th>Created Date</th>
                <th style={{ width: 140 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((d) => (
                <tr key={d._id}>
                  <td style={{ fontWeight: 600 }}>{d.name}</td>
                  <td>{d.code}</td>
                  <td>{new Date(d.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-navy me-2" onClick={() => openEdit(d)}>
                      Edit
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => setDeleteTarget(d)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="modal d-block" style={{ background: "rgba(22,26,46,0.45)" }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">{editing ? "Edit Department" : "Add Department"}</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body">
                  {formError && <div className="alert alert-danger py-2">{formError}</div>}
                  <div className="mb-3">
                    <label className="form-label">Department Name</label>
                    <input
                      className="form-control"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-1">
                    <label className="form-label">Department Code</label>
                    <input
                      className="form-control"
                      value={form.code}
                      onChange={(e) => setForm({ ...form, code: e.target.value })}
                      placeholder="e.g. CSE"
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-outline-navy" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-coral">
                    {editing ? "Save Changes" : "Create Department"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        show={!!deleteTarget}
        title="Delete Department"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This cannot be undone.`}
        confirmLabel="Delete"
        danger
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </DashboardLayout>
  );
};

export default Departments;
