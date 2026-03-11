import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { CheckCircle, XCircle } from 'lucide-react';

const LeaveManagement = () => {
    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchLeaves = async () => {
        try {
            const res = await api.get('/leaves');
            setLeaves(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLeaves();
    }, []);

    const updateStatus = async (id, status) => {
        try {
            await api.put(`/leaves/${id}/status?status=${status}`);
            fetchLeaves();
        } catch (err) {
            console.error(err);
            alert("Failed to update status");
        }
    };

    return (
        <div className="card shadow-sm border-0">
            <div className="card-body p-4">
                <h4 className="fw-bold mb-4">Leave Management</h4>

                {loading ? <div className="text-center p-4">Loading...</div> : (
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th>Staff Name</th>
                                    <th>Leave Type</th>
                                    <th>Duration</th>
                                    <th>Reason</th>
                                    <th>Status</th>
                                    <th className="text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {leaves.length === 0 ? (
                                    <tr><td colSpan="6" className="text-center py-4">No leave requests found.</td></tr>
                                ) : (
                                    leaves.map(leave => (
                                        <tr key={leave.id}>
                                            <td className="fw-bold">{leave.staffName}</td>
                                            <td>{leave.leaveType}</td>
                                            <td>{leave.startDate} to {leave.endDate}</td>
                                            <td>{leave.reason}</td>
                                            <td>
                                                <span className={`badge ${leave.status === 'APPROVED' ? 'bg-success' : leave.status === 'REJECTED' ? 'bg-danger' : 'bg-warning text-dark'}`}>
                                                    {leave.status}
                                                </span>
                                            </td>
                                            <td className="text-end">
                                                {leave.status === 'PENDING' && (
                                                    <>
                                                        <button className="btn btn-sm btn-outline-success me-2" onClick={() => updateStatus(leave.id, 'APPROVED')} title="Approve">
                                                            <CheckCircle size={16} />
                                                        </button>
                                                        <button className="btn btn-sm btn-outline-danger" onClick={() => updateStatus(leave.id, 'REJECTED')} title="Reject">
                                                            <XCircle size={16} />
                                                        </button>
                                                    </>
                                                )}
                                            </td>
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

export default LeaveManagement;
