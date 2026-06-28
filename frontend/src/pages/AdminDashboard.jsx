import { useEffect, useState } from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import DashboardLayout from "../components/DashboardLayout";
import StatCard from "../components/StatCard";
import api from "../api/axios";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const DOMAIN_COLORS = ["#1B2046", "#FF6B4A", "#1FAE9A", "#F2A93B", "#6C63FF", "#E5484D"];

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/dashboard/stats")
      .then((res) => setStats(res.data.data))
      .catch((err) => setError(err.response?.data?.message || "Failed to load dashboard stats"));
  }, []);

  if (error) {
    return (
      <DashboardLayout role="admin" title="Dashboard" subtitle="Overview of the innovation pipeline">
        <div className="alert alert-danger">{error}</div>
      </DashboardLayout>
    );
  }

  if (!stats) {
    return (
      <DashboardLayout role="admin" title="Dashboard" subtitle="Overview of the innovation pipeline">
        <div className="text-muted-ias">Loading dashboard...</div>
      </DashboardLayout>
    );
  }

  const barData = {
    labels: stats.domainDistribution.map((d) => d.domain),
    datasets: [
      {
        label: "Ideas",
        data: stats.domainDistribution.map((d) => d.count),
        backgroundColor: "#FF6B4A",
        borderRadius: 6,
        maxBarThickness: 38,
      },
    ],
  };

  const pieData = {
    labels: stats.domainDistribution.map((d) => d.domain),
    datasets: [
      {
        data: stats.domainDistribution.map((d) => d.count),
        backgroundColor: DOMAIN_COLORS,
        borderWidth: 0,
      },
    ],
  };

  return (
    <DashboardLayout role="admin" title="Dashboard" subtitle="Overview of the innovation pipeline">
      <div className="row g-3 mb-4">
        <div className="col-md-3 col-sm-6">
          <StatCard label="Total Students" value={stats.totalStudents} icon="🎓" color="#1B2046" />
        </div>
        <div className="col-md-3 col-sm-6">
          <StatCard label="Total Departments" value={stats.totalDepartments} icon="🏛️" color="#6C63FF" />
        </div>
        <div className="col-md-3 col-sm-6">
          <StatCard label="Total Ideas" value={stats.totalIdeas} icon="💡" color="#FF6B4A" />
        </div>
        <div className="col-md-3 col-sm-6">
          <StatCard label="Pending Ideas" value={stats.pendingIdeas} icon="⏳" color="#F2A93B" />
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-6 col-sm-6">
          <StatCard label="Approved Ideas" value={stats.approvedIdeas} icon="✅" color="#1FAE9A" />
        </div>
        <div className="col-md-6 col-sm-6">
          <StatCard label="Rejected Ideas" value={stats.rejectedIdeas} icon="✖️" color="#E5484D" />
        </div>
      </div>

      <div className="row g-3">
        <div className="col-lg-7">
          <div className="panel" style={{ height: 360 }}>
            <div className="panel-title">Idea Distribution by Domain</div>
            <div style={{ height: 280 }}>
              <Bar
                data={barData}
                options={{
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false } },
                  scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
                }}
              />
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="panel" style={{ height: 360 }}>
            <div className="panel-title">Domain Share</div>
            <div style={{ height: 280 }}>
              <Pie data={pieData} options={{ maintainAspectRatio: false }} />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
