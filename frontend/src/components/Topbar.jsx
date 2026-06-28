import { useAuth } from "../context/AuthContext";

const Topbar = ({ title, subtitle }) => {
  const { user } = useAuth();
  return (
    <header className="app-topbar">
      <div>
        <h4>{title}</h4>
        {subtitle && <div className="subtitle">{subtitle}</div>}
      </div>
      <div className="d-flex align-items-center gap-2">
        <div
          className="rounded-circle d-flex align-items-center justify-content-center"
          style={{ width: 38, height: 38, background: "#1B2046", color: "#fff", fontWeight: 700 }}
        >
          {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: "0.88rem" }}>{user?.name}</div>
          <div className="text-muted-ias" style={{ fontSize: "0.76rem" }}>
            {user?.email}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
