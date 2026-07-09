import React from 'react';

const Modal = ({ open, title, children, onClose }) => {
  if (!open) return null;

  return (
    <div className="modal-backdrop">
      <section className="modal-panel">
        <header className="modal-header">
          <h2>{title}</h2>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Cerrar">
            x
          </button>
        </header>
        {children}
      </section>
    </div>
  );
};

export default Modal;
