import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Building, Trash2, Search } from 'lucide-react';

const Departments = () => {
    const [departments, setDepartments] = useState([]);
    const [newDept, setNewDept] = useState('');
    const [filterQuery, setFilterQuery] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchDepartments = async () => {
        try {
            const response = await api.get('/departments');
            setDepartments(response.data);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch departments", err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDepartments();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await api.post('/departments', { name: newDept });
            setNewDept('');
            fetchDepartments();
        } catch (err) {
            console.error("Failed to add department", err);
        }
    };

    const handleDelete = async (id) => {
        if(window.confirm('Are you sure you want to delete this department?')) {
            try {
                await api.delete(`/departments/${id}`);
                fetchDepartments();
            } catch (err) {
                console.error("Failed to delete department", err);
                alert("Could not delete department (it might have staff assigned).");
            }
        }
    };

    const filteredDepartments = departments.filter(dept => 
        dept.name.toLowerCase().includes(filterQuery.toLowerCase())
    );

    return (
        <div className="row">
            <div className="col-md-8">
                <div className="card shadow-sm border-0">
                    <div className="card-body p-4">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h4 className="fw-bold mb-0">Departments Directory</h4>
                            <div className="input-group" style={{ maxWidth: '250px' }}>
                                <span className="input-group-text bg-white"><Search size={16} className="text-muted" /></span>
                                <input 
                                    type="text" 
                                    className="form-control border-start-0 ps-0" 
                                    placeholder="Filter departments..." 
                                    value={filterQuery}
                                    onChange={(e) => setFilterQuery(e.target.value)}
                                />
                            </div>
                        </div>

                        {loading ? <p>Loading...</p> : (
                            <table className="table table-hover align-middle">
                                <thead className="table-light">
                                    <tr>
                                        <th>ID</th>
                                        <th>Department Name</th>
                                        <th className="text-end">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredDepartments.map(dept => (
                                        <tr key={dept.id}>
                                            <td className="text-muted">#{dept.id}</td>
                                            <td className="fw-bold"><Building size={16} className="me-2 text-primary"/>{dept.name}</td>
                                            <td className="text-end">
                                                <button 
                                                    className="btn btn-sm btn-light border"
                                                    onClick={() => handleDelete(dept.id)}
                                                    title="Delete Department"
                                                >
                                                    <Trash2 size={16} className="text-danger" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredDepartments.length === 0 && (
                                        <tr><td colSpan="3" className="text-center py-4 text-muted">No departments match your filter.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
            <div className="col-md-4">
                <div className="card shadow-sm border-0">
                    <div className="card-body p-4 bg-light rounded">
                        <h5 className="fw-bold mb-3">Add Department</h5>
                        <form onSubmit={handleAdd}>
                            <div className="mb-3">
                                <label className="form-label text-muted">Department Name</label>
                                <input type="text" className="form-control" value={newDept} onChange={(e) => setNewDept(e.target.value)} required />
                            </div>
                            <button type="submit" className="btn btn-primary w-100">Add Department</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Departments;
