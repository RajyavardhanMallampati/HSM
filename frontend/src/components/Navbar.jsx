import React from 'react';

const Navbar = () => {
  return (
    <div className="topbar d-flex justify-content-between align-items-center p-3">
      <h5 className="mb-0 text-muted">Hospital Admin Dashboard</h5>
      <div className="d-flex align-items-center gap-2">
        <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', fontWeight: 'bold' }}>
          AD
        </div>
        <span className="fw-medium">Administrator</span>
      </div>
    </div>
  );
};

export default Navbar;
