import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Users, Building, CalendarClock, DollarSign } from 'lucide-react';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalStaff: 0,
        totalDepartments: 0,
        upcomingShifts: 0,
        currentMonthPayroll: 0,
        totalDoctors: 0,
        totalNurses: 0,
        totalShiftsToday: 0,
        pendingLeaveRequests: 0
    });

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await api.get('/dashboard');
                setStats(response.data);
            } catch (err) {
                console.error("Error fetching dashboard stats", err);
            }
        };
        fetchDashboard();
    }, []);

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold">Hospital Dashboard</h2>
                <div className="text-muted">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
            </div>

            <div className="row g-4 mb-4">
                <div className="col-md-3">
                    <div className="card shadow-sm border-0 border-start border-4 border-primary h-100">
                        <div className="card-body">
                            <h6 className="text-muted text-uppercase fw-semibold mb-2">Total Staff</h6>
                            <h2 className="fw-bold mb-0">{stats.totalStaff}</h2>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card shadow-sm border-0 border-start border-4 border-info h-100">
                        <div className="card-body">
                            <h6 className="text-muted text-uppercase fw-semibold mb-2">Doctors / Nurses</h6>
                            <h2 className="fw-bold mb-0">{stats.totalDoctors} / {stats.totalNurses}</h2>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card shadow-sm border-0 border-start border-4 border-success h-100">
                        <div className="card-body">
                            <h6 className="text-muted text-uppercase fw-semibold mb-2">Today's Shifts</h6>
                            <h2 className="fw-bold mb-0">{stats.totalShiftsToday}</h2>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card shadow-sm border-0 border-start border-4 border-warning h-100">
                        <div className="card-body">
                            <h6 className="text-muted text-uppercase fw-semibold mb-2">Pending Leaves</h6>
                            <h2 className="fw-bold mb-0">{stats.pendingLeaveRequests}</h2>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4">
                <div className="col-md-8">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-4">Recent Updates</h5>
                            <div className="alert alert-info border-0 bg-info bg-opacity-10 text-dark">
                                Welcome to the enhanced Hospital Staff Management System. Total active departments currently stand at {stats.totalDepartments}.
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card shadow-sm border-0 h-100 bg-primary text-white">
                        <div className="card-body p-4 d-flex flex-column justify-content-center text-center">
                            <h4 className="fw-bold mb-3">Quick Actions</h4>
                            <button className="btn btn-light mb-2 w-100 text-start">👤 Add New Staff</button>
                            <button className="btn btn-light mb-2 w-100 text-start">📅 Assign Shift</button>
                            <button className="btn btn-light w-100 text-start">💰 Process Payroll</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
