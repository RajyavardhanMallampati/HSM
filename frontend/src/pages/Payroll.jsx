import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Payroll = () => {
    const [payrolls, setPayrolls] = useState([]);
    const [staffList, setStaffList] = useState([]);
    const [loading, setLoading] = useState(true);

    const [newPayroll, setNewPayroll] = useState({ staffId: '', month: '', amount: '', status: 'PAID' });

    const fetchData = async () => {
        try {
            const [payrollRes, staffRes] = await Promise.all([api.get('/payroll'), api.get('/staff')]);
            setPayrolls(payrollRes.data);
            setStaffList(staffRes.data);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch data", err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await api.post('/payroll', newPayroll);
            setNewPayroll({ staffId: '', month: '', amount: '', status: 'PAID' });
            fetchData();
        } catch (err) {
            console.error("Failed to create payroll", err);
        }
    };

    return (
        <div className="row">
            <div className="col-md-8">
                <div className="card shadow-sm border-0">
                    <div className="card-body p-4">
                        <h4 className="fw-bold mb-4">Payroll History</h4>
                        {loading ? <p>Loading...</p> : (
                            <table className="table table-hover">
                                <thead className="table-light">
                                    <tr>
                                        <th>Month</th>
                                        <th>Staff Name</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {payrolls.map(p => (
                                        <tr key={p.id}>
                                            <td className="fw-medium">{p.month}</td>
                                            <td>{p.staffName}</td>
                                            <td className="fw-bold text-success">${p.amount}</td>
                                            <td>
                                                <span className={`badge ${p.status === 'PAID' ? 'bg-success' : 'bg-danger'}`}>
                                                    {p.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
            <div className="col-md-4">
                <div className="card shadow-sm border-0">
                    <div className="card-body p-4 bg-light rounded">
                        <h5 className="fw-bold mb-3">Process Payroll</h5>
                        <form onSubmit={handleAdd}>
                            <div className="mb-3">
                                <label className="form-label text-muted">Staff Member</label>
                                <select className="form-select" value={newPayroll.staffId} onChange={(e) => setNewPayroll({...newPayroll, staffId: e.target.value})} required>
                                    <option value="">Select Staff...</option>
                                    {staffList.map(s => <option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>)}
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-muted">Month (e.g. March 2024)</label>
                                <input type="text" className="form-control" value={newPayroll.month} onChange={(e) => setNewPayroll({...newPayroll, month: e.target.value})} required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-muted">Amount ($)</label>
                                <input type="number" step="0.01" className="form-control" value={newPayroll.amount} onChange={(e) => setNewPayroll({...newPayroll, amount: e.target.value})} required />
                            </div>
                            <div className="mb-4">
                                <label className="form-label text-muted">Status</label>
                                <select className="form-select" value={newPayroll.status} onChange={(e) => setNewPayroll({...newPayroll, status: e.target.value})} required>
                                    <option value="PAID">Paid</option>
                                    <option value="UNPAID">Unpaid</option>
                                </select>
                            </div>
                            <button type="submit" className="btn btn-primary w-100">Record Payroll</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payroll;
