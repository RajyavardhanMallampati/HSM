import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Roles = () => {
    const [roles, setRoles] = useState([]);
    const [newRole, setNewRole] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchRoles = async () => {
        try {
            const response = await api.get('/roles');
            setRoles(response.data);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch roles", err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRoles();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await api.post('/roles', { title: newRole });
            setNewRole('');
            fetchRoles();
        } catch (err) {
            console.error("Failed to add role", err);
        }
    };

    return (
        <div className="row">
            <div className="col-md-8">
                <div className="card shadow-sm border-0">
                    <div className="card-body p-4">
                        <h4 className="fw-bold mb-4">Hospital Roles</h4>
                        {loading ? <p>Loading...</p> : (
                            <table className="table">
                                <thead className="table-light">
                                    <tr>
                                        <th>ID</th>
                                        <th>Role Title</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {roles.map(role => (
                                        <tr key={role.id}>
                                            <td>#{role.id}</td>
                                            <td className="fw-bold">{role.title}</td>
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
                        <h5 className="fw-bold mb-3">Add Employee Role</h5>
                        <form onSubmit={handleAdd}>
                            <div className="mb-3">
                                <label className="form-label text-muted">Role Title</label>
                                <input type="text" className="form-control" value={newRole} onChange={(e) => setNewRole(e.target.value)} required />
                            </div>
                            <button type="submit" className="btn btn-primary w-100">Add Role</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Roles;
