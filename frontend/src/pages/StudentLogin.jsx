import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const StudentLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { studentLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await studentLogin(email, password);
      navigate("/student/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-aside">
        <div className="eyebrow">Student Portal</div>
        <h1>Pitch your idea. Track it through to a decision.</h1>
        <p>Submit project ideas, follow their status, and see exactly why one was approved or sent back.</p>
      </div>
      <div className="auth-form-wrap">
        <div className="auth-card">
          <h3 className="mb-1">Student sign in</h3>
          <p className="text-muted-ias mb-4">Enter your credentials to continue.</p>

          {error && <div className="alert alert-danger py-2">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email address</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                required
              />
            </div>
            <button className="btn btn-coral w-100" disabled={submitting}>
              {submitting ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="auth-switch">
            New here? <Link to="/student/signup">Create a student account</Link>
          </div>
          <div className="auth-switch">
            Are you an admin? <Link to="/admin/login">Admin sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentLogin;
