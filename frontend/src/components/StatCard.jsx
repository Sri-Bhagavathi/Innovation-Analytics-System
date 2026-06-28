const StatCard = ({ label, value, icon, color }) => {
  return (
    <div className="stat-card">
      <div className="icon-wrap" style={{ background: `${color}1A`, color }}>
        {icon}
      </div>
      <div>
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
      </div>
    </div>
  );
};

export default StatCard;
