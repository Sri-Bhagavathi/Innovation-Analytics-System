import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const StudentSignup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    department: "",
    year: "",
    semester: "",
  });
  const [departments, setDepartments] = useState([]);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { studentSignup } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/departments").then((res) => setDepartments(res.data.data)).catch(() => {});
  }, []);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await studentSignup(form);
      navigate("/student/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-aside">
        <div className="eyebrow">Student Portal</div>
        <h1>Create your student account.</h1>
        <p>You'll be able to submit ideas and track their status right after.</p>
      </div>
      <div className="auth-form-wrap">
        <div className="auth-card" style={{ maxWidth: 440 }}>
          <h3 className="mb-1">Create student account</h3>
          <p className="text-muted-ias mb-4">Fill in your details below.</p>

          {error && <div className="alert alert-danger py-2">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Full name</label>
              <input className="form-control" value={form.name} onChange={update("name")} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email address</label>
              <input
                type="email"
                className="form-control"
                value={form.email}
                onChange={update("email")}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Department</label>
              <select className="form-select" value={form.department} onChange={update("department")} required>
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
                  onChange={update("year")}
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
                  onChange={update("semester")}
                  required
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                value={form.password}
                onChange={update("password")}
                minLength={6}
                required
              />
            </div>
            <button className="btn btn-coral w-100" disabled={submitting}>
              {submitting ? "Creating account..." : "Create account"}
            </button>
          </form>

          <div className="auth-switch">
            Already have an account? <Link to="/student/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentSignup;
