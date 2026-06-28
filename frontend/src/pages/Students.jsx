import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import ConfirmModal from "../components/ConfirmModal";
import api from "../api/axios";

const emptyForm = { name: "", email: "", department: "", year: "", semester: "", password: "" };

const Students = () => {
  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [studentsRes, deptRes] = await Promise.all([api.get("/students"), api.get("/departments")]);
      setStudents(studentsRes.data.data);
      setDepartments(deptRes.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setFormError("");
    setShowModal(true);
  };

  const openEdit = (student) => {
    setEditing(student);
    setForm({
      name: student.name,
      email: student.email,
      department: student.department?._id || "",
      year: student.year,
      semester: student.semester,
      password: "",
    });
    setFormError("");
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    try {
      const payload = { ...form };
      if (editing && !payload.password) delete payload.password;

      if (editing) {
        await api.put(`/students/${editing._id}`, payload);
      } else {
        await api.post("/students", payload);
      }
      setShowModal(false);
      loadData();
    } catch (err) {
      setFormError(err.response?.data?.message || "Something went wrong");
    }
  };

  const confirmDelete = async () => {
    try {
      await api.delete(`/students/${deleteTarget._id}`);
      setDeleteTarget(null);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete student");
      setDeleteTarget(null);
    }
  };

  return (
    <DashboardLayout role="admin" title="Students" subtitle="Manage student accounts">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="text-muted-ias">{students.length} student(s)</div>
        <button className="btn btn-coral" onClick={openCreate} disabled={departments.length === 0}>
          + Add Student
        </button>
      </div>

      {departments.length === 0 && (
        <div className="alert alert-warning">Create a department first before adding students.</div>
      )}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="panel">
        {loading ? (
          <div className="text-muted-ias">Loading...</div>
        ) : students.length === 0 ? (
          <div className="empty-state">No students yet. Add the first one to get started.</div>
        ) : (
          <table className="ias-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Year</th>
                <th>Semester</th>
                <th style={{ width: 140 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s._id}>
                  <td style={{ fontWeight: 600 }}>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.department?.code || "—"}</td>
                  <td>{s.year}</td>
                  <td>{s.semester}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-navy me-2" onClick={() => openEdit(s)}>
                      Edit
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => setDeleteTarget(s)}>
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
                  <h5 className="modal-title">{editing ? "Edit Student" : "Add Student"}</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body">
                  {formError && <div className="alert alert-danger py-2">{formError}</div>}
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input
                      className="form-control"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Department</label>
                    <select
                      className="form-select"
                      value={form.department}
                      onChange={(e) => setForm({ ...form, department: e.target.value })}
                      required
                    >
                      <option value="">Select department</option>
                      {departments.map((d) => (
                        <option key={d._id} value={d._id}>
                          {d.name} ({d.code})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="row mb-3">
                    <div className="col-6">
                      <label className="form-label">Year</label>
                      <input
                        type="number"
                        min="1"
                        max="5"
                        className="form-control"
                        value={form.year}
                        onChange={(e) => setForm({ ...form, year: e.target.value })}
                        required
                      />
                    </div>
                    <div className="col-6">
                      <label className="form-label">Semester</label>
                      <input
                        type="number"
                        min="1"
                        max="10"
                        className="form-control"
                        value={form.semester}
                        onChange={(e) => setForm({ ...form, semester: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="mb-1">
                    <label className="form-label">
                      Password {editing && <span className="text-muted-ias">(leave blank to keep current)</span>}
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      minLength={6}
                      required={!editing}
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-outline-navy" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-coral">
                    {editing ? "Save Changes" : "Add Student"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        show={!!deleteTarget}
        title="Delete Student"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This cannot be undone.`}
        confirmLabel="Delete"
        danger
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </DashboardLayout>
  );
};

export default Students;
