import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Edit, Trash2, Plus, Search, Eye } from 'lucide-react';

const StaffList = () => {
    const [staffList, setStaffList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState('');
    const [departmentId, setDepartmentId] = useState('');
    const [roleId, setRoleId] = useState('');
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    
    // dropdown data
    const [departments, setDepartments] = useState([]);
    const [roles, setRoles] = useState([]);
    
    const navigate = useNavigate();

    useEffect(() => {
        const fetchFilters = async () => {
            try {
                const [deptRes, roleRes] = await Promise.all([
                    api.get('/departments'),
                    api.get('/roles')
                ]);
                setDepartments(deptRes.data);
                setRoles(roleRes.data);
            } catch (err) {
                console.error("Failed to load filter options", err);
            }
        };
        fetchFilters();
    }, []);

    const fetchStaff = async () => {
        setLoading(true);
        try {
            let url = `/staff?query=${query}&page=${page}&size=5`;
            if (departmentId) url += `&departmentId=${departmentId}`;
            if (roleId) url += `&roleId=${roleId}`;
            
            const response = await api.get(url);
            if (response.data.content !== undefined) {
                // Paginated response
                setStaffList(response.data.content);
                setTotalPages(response.data.totalPages);
            } else {
                // List response backup
                setStaffList(response.data);
                setTotalPages(1);
            }
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch staff list", err);
            setLoading(false);
        }
    };

    useEffect(() => {
        const delays = setTimeout(() => fetchStaff(), 300);
        return () => clearTimeout(delays);
    }, [query, departmentId, roleId, page]);

    const handleDelete = async (id) => {
        if(window.confirm('Are you sure you want to remove this staff member?')) {
            try {
                await api.delete(`/staff/${id}`);
                fetchStaff();
            } catch (err) {
                console.error("Failed to delete staff", err);
                alert("Failed to delete staff member.");
            }
        }
    };

    return (
        <div className="card shadow-sm border-0">
            <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4 className="fw-bold mb-0">Staff Directory</h4>
                    <button className="btn btn-primary d-flex align-items-center gap-2" onClick={() => navigate('/staff/new')}>
                        <Plus size={18} /> Add New Staff
                    </button>
                </div>

                <div className="mb-4 d-flex gap-3 flex-wrap">
                    <div className="input-group" style={{ maxWidth: '350px' }}>
                        <span className="input-group-text bg-white"><Search size={18} className="text-muted" /></span>
                        <input 
                            type="text" 
                            className="form-control border-start-0 ps-0" 
                            placeholder="Search by name, ID or email..." 
                            value={query}
                            onChange={(e) => { setQuery(e.target.value); setPage(0); }}
                        />
                    </div>
                    
                    <select 
                        className="form-select" 
                        style={{ maxWidth: '200px' }}
                        value={departmentId}
                        onChange={(e) => { setDepartmentId(e.target.value); setPage(0); }}
                    >
                        <option value="">All Departments</option>
                        {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>

                    <select 
                        className="form-select" 
                        style={{ maxWidth: '200px' }}
                        value={roleId}
                        onChange={(e) => { setRoleId(e.target.value); setPage(0); }}
                    >
                        <option value="">All Roles</option>
                        {roles.map(r => <option key={r.id} value={r.id}>{r.title}</option>)}
                    </select>
                </div>

                {loading ? (
                    <div className="text-center p-5">Loading staff data...</div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th>Employee ID</th>
                                    <th>Name</th>
                                    <th>Contact</th>
                                    <th>Department</th>
                                    <th>Role</th>
                                    <th className="text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {staffList.length === 0 ? (
                                    <tr><td colSpan="6" className="text-center py-4 text-muted">No staff members found.</td></tr>
                                ) : (
                                    staffList.map(staff => (
                                        <tr key={staff.id}>
                                            <td className="fw-semibold text-primary">{staff.empId || `#${staff.id}`}</td>
                                            <td>
                                                <div className="fw-bold">{staff.firstName} {staff.lastName}</div>
                                                <small className="text-muted">{staff.gender}</small>
                                            </td>
                                            <td>
                                                <div>{staff.email}</div>
                                                <small className="text-muted">{staff.phone}</small>
                                            </td>
                                            <td><span className="badge bg-info bg-opacity-10 text-info fw-semibold border border-info">{staff.departmentName || 'N/A'}</span></td>
                                            <td><span className="badge bg-secondary bg-opacity-10 text-secondary fw-semibold border border-secondary">{staff.roleTitle || 'N/A'}</span></td>
                                            <td className="text-end">
                                                <button 
                                                    className="btn btn-sm btn-light border me-2"
                                                    onClick={() => navigate(`/staff/${staff.id}`)}
                                                    title="View Profile"
                                                >
                                                    <Eye size={16} className="text-primary" />
                                                </button>
                                                <button 
                                                    className="btn btn-sm btn-light border me-2"
                                                    onClick={() => navigate(`/staff/edit/${staff.id}`)}
                                                >
                                                    <Edit size={16} className="text-secondary" />
                                                </button>
                                                <button 
                                                    className="btn btn-sm btn-light border"
                                                    onClick={() => handleDelete(staff.id)}
                                                    title="Delete Staff"
                                                >
                                                    <Trash2 size={16} className="text-danger" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                        
                        {totalPages > 1 && (
                            <div className="d-flex justify-content-between align-items-center mt-3">
                                <span className="text-muted small">Showing page {page + 1} of {totalPages}</span>
                                <div className="btn-group">
                                    <button className="btn btn-sm btn-outline-secondary" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</button>
                                    <button className="btn btn-sm btn-outline-secondary" disabled={page + 1 >= totalPages} onClick={() => setPage(page + 1)}>Next</button>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default StaffList;
