import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Shifts = () => {
    const [shifts, setShifts] = useState([]);
    const [staffList, setStaffList] = useState([]);
    const [loading, setLoading] = useState(true);

    const [newShift, setNewShift] = useState({ staffId: '', shiftDate: '', shiftType: 'MORNING' });

    const fetchData = async () => {
        try {
            const [shiftRes, staffRes] = await Promise.all([api.get('/shifts'), api.get('/staff')]);
            setShifts(shiftRes.data);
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
            await api.post('/shifts', newShift);
            setNewShift({ staffId: '', shiftDate: '', shiftType: 'MORNING' });
            fetchData();
        } catch (err) {
            console.error("Failed to assign shift", err);
        }
    };

    const getBadgeClass = (type) => {
        switch(type) {
            case 'MORNING': return 'bg-success';
            case 'EVENING': return 'bg-warning text-dark';
            case 'NIGHT': return 'bg-dark';
            default: return 'bg-secondary';
        }
    };

    return (
        <div className="row">
            <div className="col-md-8">
                <div className="card shadow-sm border-0">
                    <div className="card-body p-4">
                        <h4 className="fw-bold mb-4">Shift Assignments</h4>
                        {loading ? <p>Loading...</p> : (
                            <table className="table table-hover">
                                <thead className="table-light">
                                    <tr>
                                        <th>Date</th>
                                        <th>Staff Name</th>
                                        <th>Shift Type</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {shifts.map(shift => (
                                        <tr key={shift.id}>
                                            <td className="fw-medium">{shift.shiftDate}</td>
                                            <td>{shift.staffName}</td>
                                            <td><span className={`badge ${getBadgeClass(shift.shiftType)}`}>{shift.shiftType}</span></td>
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
                        <h5 className="fw-bold mb-3">Assign Shift</h5>
                        <form onSubmit={handleAdd}>
                            <div className="mb-3">
                                <label className="form-label text-muted">Staff Member</label>
                                <select className="form-select" value={newShift.staffId} onChange={(e) => setNewShift({...newShift, staffId: e.target.value})} required>
                                    <option value="">Select Staff...</option>
                                    {staffList.map(s => <option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>)}
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label text-muted">Date</label>
                                <input type="date" className="form-control" value={newShift.shiftDate} onChange={(e) => setNewShift({...newShift, shiftDate: e.target.value})} required />
                            </div>
                            <div className="mb-4">
                                <label className="form-label text-muted">Shift Type</label>
                                <select className="form-select" value={newShift.shiftType} onChange={(e) => setNewShift({...newShift, shiftType: e.target.value})} required>
                                    <option value="MORNING">Morning</option>
                                    <option value="EVENING">Evening</option>
                                    <option value="NIGHT">Night</option>
                                </select>
                            </div>
                            <button type="submit" className="btn btn-primary w-100">Assign Shift</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Shifts;
