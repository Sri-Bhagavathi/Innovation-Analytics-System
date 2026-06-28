const ConfirmModal = ({ show, title, message, confirmLabel = "Confirm", onConfirm, onCancel, danger }) => {
  if (!show) return null;
  return (
    <div
      className="modal d-block"
      style={{ background: "rgba(22,26,46,0.45)" }}
      tabIndex="-1"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button type="button" className="btn-close" onClick={onCancel}></button>
          </div>
          <div className="modal-body">
            <p className="mb-0">{message}</p>
          </div>
          <div className="modal-footer">
            <button className="btn btn-outline-navy" onClick={onCancel}>
              Cancel
            </button>
            <button
              className={danger ? "btn btn-danger" : "btn btn-coral"}
              onClick={onConfirm}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
