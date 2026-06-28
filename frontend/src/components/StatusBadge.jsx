const StatusBadge = ({ status }) => {
  const cls =
    status === "Approved" ? "badge-approved" : status === "Rejected" ? "badge-rejected" : "badge-pending";
  return <span className={`badge-status ${cls}`}>{status}</span>;
};

export default StatusBadge;
