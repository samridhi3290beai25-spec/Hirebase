// MODAL - a popup window. Used for "Easy Apply".
// `children` is whatever we put between <Modal> ... </Modal>.
import { useEffect } from "react";

function Modal({ onClose, maxWidth, children }) {
  // close the popup when the Escape key is pressed
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey); // cleanup
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      {/* stopPropagation = clicking inside the card should NOT close the popup */}
      <div className="modal-card" style={maxWidth ? { maxWidth } : undefined} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" type="button" aria-label="Close modal" onClick={onClose}>&times;</button>
        {children}
      </div>
    </div>
  );
}

export default Modal;
