import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const adminLinks = [
  { to: "/admin/dashboard", label: "Dashboard", icon: "📊" },
  { to: "/admin/departments", label: "Departments", icon: "🏛️" },
  { to: "/admin/students", label: "Students", icon: "🎓" },
  { to: "/admin/ideas", label: "Ideas", icon: "💡" },
];

const studentLinks = [
  { to: "/student/dashboard", label: "My Profile", icon: "🪪" },
  { to: "/student/submit-idea", label: "Submit New Idea", icon: "✨" },
  { to: "/student/my-ideas", label: "My Ideas", icon: "📁" },
];

const Sidebar = ({ role }) => {
  const links = role === "admin" ? adminLinks : studentLinks;
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(role === "admin" ? "/admin/login" : "/student/login");
  };

  return (
    <aside className="app-sidebar">
      <div className="brand">
        <span className="dot"></span>
        Innovation Analytics
      </div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
          >
            <span>{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
        <div className="sidebar-link" onClick={handleLogout} style={{ marginTop: 8 }}>
          <span>🚪</span> Logout
        </div>
      </nav>
      <div className="sidebar-foot">{role === "admin" ? "Admin Portal" : "Student Portal"}</div>
    </aside>
  );
};

export default Sidebar;
