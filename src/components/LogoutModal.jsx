import React from 'react';
import { useApp } from '../context/AppContext';
import useDismiss from '../hooks/useDismiss';
import './LogoutModal.css';

export default function LogoutModal() {
  const { setShowLogoutModal } = useApp();
  const boxRef = useDismiss(true, () => setShowLogoutModal(false));

  function handleLogout() {
    setShowLogoutModal(false);
    alert('Logged out successfully!');
  }

  return (
    <div className="modal-backdrop">
      <div className="modal-box" ref={boxRef}>
        <h2 className="modal-title">Leaving already?</h2>
        <hr className="modal-divider" />
        <p className="modal-text">
          You can log back in anytime to continue your meetings with HINTIQ.
        </p>
        <div className="modal-actions">
          <button className="modal-btn cancel" onClick={() => setShowLogoutModal(false)}>
            Cancel
          </button>
          <button className="modal-btn logout" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}
