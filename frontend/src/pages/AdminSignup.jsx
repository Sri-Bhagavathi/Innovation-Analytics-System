import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminSignup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { adminSignup } = useAuth();
  const navigate = useNavigate();

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await adminSignup(form);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-aside">
        <div className="eyebrow">Admin Portal</div>
        <h1>Set up a new admin account.</h1>
        <p>Admins manage departments, students and review every submitted idea.</p>
      </div>
      <div className="auth-form-wrap">
        <div className="auth-card">
          <h3 className="mb-1">Create admin account</h3>
          <p className="text-muted-ias mb-4">Takes less than a minute.</p>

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
            Already have an account? <Link to="/admin/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSignup;
