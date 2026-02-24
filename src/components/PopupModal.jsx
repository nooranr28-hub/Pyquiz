function PopupModal({ isOpen, type = "info", title, message, onClose }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="popup-overlay" role="presentation">
      <div className={`popup-card popup-${type}`} role="alertdialog" aria-modal="true">
        <h3>{title}</h3>
        <p>{message}</p>
        <button type="button" onClick={onClose}>
          OK
        </button>
      </div>
    </div>
  );
}

export default PopupModal;
