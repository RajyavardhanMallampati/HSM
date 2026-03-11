import React, { useState, useEffect } from 'react';
import api from '../services/api';

const AttendanceTracking = () => {
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchAttendance = async () => {
        try {
            const res = await api.get('/attendance');
            setAttendance(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAttendance();
    }, []);

    return (
        <div className="card shadow-sm border-0">
            <div className="card-body p-4">
                <h4 className="fw-bold mb-4">Attendance Tracking</h4>

                {loading ? <div className="text-center p-4">Loading...</div> : (
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th>Staff Name</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Check In</th>
                                </tr>
                            </thead>
                            <tbody>
                                {attendance.length === 0 ? (
                                    <tr><td colSpan="4" className="text-center py-4">No attendance records found.</td></tr>
                                ) : (
                                    attendance.map(record => (
                                        <tr key={record.id}>
                                            <td className="fw-bold">{record.staffName}</td>
                                            <td>{record.date}</td>
                                            <td>
                                                <span className={`badge ${record.status === 'PRESENT' ? 'bg-success' : record.status === 'LATE' ? 'bg-warning text-dark' : 'bg-danger'}`}>
                                                    {record.status}
                                                </span>
                                            </td>
                                            <td>{record.checkInTime ? new Date(record.checkInTime).toLocaleTimeString() : 'N/A'}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AttendanceTracking;
