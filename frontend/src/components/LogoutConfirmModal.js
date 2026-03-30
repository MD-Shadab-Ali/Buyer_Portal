function LogoutConfirmModal({ isOpen, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div className="modal-container" style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        maxWidth: '400px',
        width: '90%',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
      }}>
        <div className="modal-header" style={{
          padding: '1rem',
          borderBottom: '1px solid #e9ecef'
        }}>
          <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Sign Out</h3>
        </div>
        <div className="modal-body" style={{ padding: '1rem' }}>
          <p style={{ margin: '0 0 0.5rem 0' }}>Are you sure you want to sign out?</p>
          <p style={{ margin: 0, color: '#6c757d', fontSize: '0.875rem' }}>
            You'll need to sign in again to access your dashboard.
          </p>
        </div>
        <div className="modal-footer" style={{
          padding: '1rem',
          borderTop: '1px solid #e9ecef',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '0.5rem'
        }}>
          <button 
            className="btn btn-outline-secondary" 
            onClick={onCancel}
          >
            Cancel
          </button>
          <button 
            className="btn btn-primary" 
            onClick={onConfirm}
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}

export default LogoutConfirmModal;