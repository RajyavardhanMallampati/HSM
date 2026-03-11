import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Building, Briefcase, CalendarClock, DollarSign, LogOut, CheckSquare, CalendarCheck } from 'lucide-react';

const Sidebar = ({ onLogout }) => {
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/staff', name: 'Staff Management', icon: <Users size={20} /> },
    { path: '/departments', name: 'Departments', icon: <Building size={20} /> },
    { path: '/roles', name: 'Roles', icon: <Briefcase size={20} /> },
    { path: '/shifts', name: 'Shifts', icon: <CalendarClock size={20} /> },
    { path: '/leaves', name: 'Leave Requests', icon: <CalendarCheck size={20} /> },
    { path: '/attendance', name: 'Attendance', icon: <CheckSquare size={20} /> },
    { path: '/payroll', name: 'Payroll', icon: <DollarSign size={20} /> },
  ];

  return (
    <div className="sidebar" style={{ width: '250px' }}>
      <div className="h3 text-center my-4">
        🏥 HSMS
      </div>
      <ul className="nav flex-column mt-4">
        {navItems.map((item) => (
          <li className="nav-item mb-2 px-3" key={item.path}>
            <Link
              to={item.path}
              className={`nav-link d-flex align-items-center gap-3 ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.icon}
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-auto px-3" style={{ position: 'absolute', bottom: '20px', width: '250px' }}>
        <button onClick={onLogout} className="btn btn-outline-light w-100 d-flex align-items-center justify-content-center gap-2">
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
