import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import StaffList from './pages/StaffList';
import StaffForm from './pages/StaffForm';
import StaffProfile from './pages/StaffProfile';
import Departments from './pages/Departments';
import Roles from './pages/Roles';
import Shifts from './pages/Shifts';
import LeaveManagement from './pages/LeaveManagement';
import AttendanceTracking from './pages/AttendanceTracking';
import Payroll from './pages/Payroll';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <div className="d-flex">
        <Sidebar onLogout={handleLogout} />
        <div className="flex-grow-1" style={{ backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
          <Navbar />
          <div className="p-4">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/staff" element={<StaffList />} />
              <Route path="/staff/new" element={<StaffForm />} />
              <Route path="/staff/edit/:id" element={<StaffForm />} />
              <Route path="/staff/:id" element={<StaffProfile />} />
              <Route path="/departments" element={<Departments />} />
              <Route path="/roles" element={<Roles />} />
              <Route path="/shifts" element={<Shifts />} />
              <Route path="/leaves" element={<LeaveManagement />} />
              <Route path="/attendance" element={<AttendanceTracking />} />
              <Route path="/payroll" element={<Payroll />} />
              <Route path="*" element={<h2>Page Not Found</h2>} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
