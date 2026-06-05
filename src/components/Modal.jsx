import { useState } from "react";
import "./modal.css";

function Modal({ children, setShowModal }) {
  const [dark, setDark] = useState(true);

  return (
    <div className={`modal ${dark ? "dark" : ""}`}>
      <button
        className="close-btn"
        onClick={() => setShowModal(null)}
      >
        ×
      </button>

      {children}

      <div className="btn-box">
        <button
          onClick={() => setDark((prev) => !prev)}
          className={`btn ${dark ? "dark-btn" : ""}`}
        >
          Mode modal
        </button>
      </div>
    </div>
  );
}

export default Modal;