import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const DashboardLayout = ({ role, title, subtitle, children }) => {
  return (
    <div className="app-shell">
      <Sidebar role={role} />
      <main className="app-main">
        <Topbar title={title} subtitle={subtitle} />
        <div className="app-content">{children}</div>
      </main>
    </div>
  );
};

export default DashboardLayout;
