import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import api from "../api/axios";

const StudentDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/students/me")
      .then((res) => setProfile(res.data.data))
      .catch((err) => setError(err.response?.data?.message || "Failed to load profile"));
  }, []);

  return (
    <DashboardLayout role="student" title="My Profile" subtitle="Your account details">
      {error && <div className="alert alert-danger">{error}</div>}
      {!profile ? (
        <div className="text-muted-ias">Loading...</div>
      ) : (
        <div className="panel" style={{ maxWidth: 560 }}>
          <div className="d-flex align-items-center gap-3 mb-4">
            <div
              className="rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: 64, height: 64, background: "#1B2046", color: "#fff", fontSize: "1.6rem", fontWeight: 700 }}
            >
              {profile.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h4 className="mb-0">{profile.name}</h4>
              <div className="text-muted-ias">{profile.email}</div>
            </div>
          </div>

          <div className="row g-3">
            <div className="col-6">
              <div className="stat-label text-muted-ias">Department</div>
              <div style={{ fontWeight: 600 }}>{profile.department?.name} ({profile.department?.code})</div>
            </div>
            <div className="col-6">
              <div className="stat-label text-muted-ias">Email</div>
              <div style={{ fontWeight: 600 }}>{profile.email}</div>
            </div>
            <div className="col-6">
              <div className="stat-label text-muted-ias">Year</div>
              <div style={{ fontWeight: 600 }}>{profile.year}</div>
            </div>
            <div className="col-6">
              <div className="stat-label text-muted-ias">Semester</div>
              <div style={{ fontWeight: 600 }}>{profile.semester}</div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default StudentDashboard;
