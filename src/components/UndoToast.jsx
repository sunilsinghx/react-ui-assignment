import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import './UndoToast.css';

export default function UndoToast({ message, onUndo, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 6000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  return createPortal(
    <div className="toast" role="status">
      <span>{message}</span>
      <button onClick={onUndo}>Undo</button>
    </div>,
    document.body,
  );
}
