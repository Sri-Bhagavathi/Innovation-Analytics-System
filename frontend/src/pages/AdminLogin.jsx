import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { adminLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await adminLogin(email, password);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-aside">
        <div className="eyebrow">Admin Portal</div>
        <h1>Run the innovation pipeline from one analytics desk.</h1>
        <p>
          Track every idea from submission to decision — departments, students and domain trends,
          all in a single dashboard.
        </p>
      </div>
      <div className="auth-form-wrap">
        <div className="auth-card">
          <h3 className="mb-1">Admin sign in</h3>
          <p className="text-muted-ias mb-4">Enter your credentials to access the dashboard.</p>

          {error && <div className="alert alert-danger py-2">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email address</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@innovation.com"
                required
              />
            </div>
            <div className="mb-4">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
            <button className="btn btn-coral w-100" disabled={submitting}>
              {submitting ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="auth-switch">
            New admin account? <Link to="/admin/signup">Create one</Link>
          </div>
          <div className="auth-switch">
            Not an admin? <Link to="/student/login">Student sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
