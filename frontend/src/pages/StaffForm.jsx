import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const StaffForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = !!id;

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        empId: '',
        gender: '',
        dob: '',
        joiningDate: '',
        address: '',
        emergencyContact: '',
        specialization: '',
        qualification: '',
        departmentId: '',
        roleId: ''
    });

    const [departments, setDepartments] = useState([]);
    const [roles, setRoles] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDependencies = async () => {
            try {
                const [deptRes, roleRes] = await Promise.all([
                    api.get('/departments'),
                    api.get('/roles')
                ]);
                setDepartments(deptRes.data);
                setRoles(roleRes.data);
            } catch (err) {
                console.error("Failed to fetch departments/roles", err);
            }
        };

        const fetchStaff = async () => {
            if (isEdit) {
                try {
                    const res = await api.get(`/staff/${id}`);
                    setFormData({
                        firstName: res.data.firstName || '',
                        lastName: res.data.lastName || '',
                        email: res.data.email || '',
                        phone: res.data.phone || '',
                        empId: res.data.empId || '',
                        gender: res.data.gender || '',
                        dob: res.data.dob || '',
                        joiningDate: res.data.joiningDate || '',
                        address: res.data.address || '',
                        emergencyContact: res.data.emergencyContact || '',
                        specialization: res.data.specialization || '',
                        qualification: res.data.qualification || '',
                        departmentId: res.data.departmentId || '',
                        roleId: res.data.roleId || ''
                    });
                } catch (err) {
                    console.error("Failed to fetch staff", err);
                    setError("Failed to load staff details.");
                }
            }
        };

        fetchDependencies();
        fetchStaff();
    }, [id, isEdit]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            if (isEdit) {
                await api.put(`/staff/${id}`, formData);
            } else {
                await api.post('/staff', formData);
            }
            navigate('/staff');
        } catch (err) {
            console.error(err);
            if (err.response && err.response.data) {
                const errorMsg = Object.values(err.response.data).join(' | ');
                setError(errorMsg || "An error occurred during save.");
            } else {
                setError("Network error.");
            }
        }
    };

    return (
        <div className="card shadow-sm border-0" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="card-body p-5">
                <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
                    <h4 className="fw-bold mb-0">{isEdit ? 'Edit Staff Member' : 'Add New Staff'}</h4>
                    <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/staff')}>Cancel</button>
                </div>
                
                {error && <div className="alert alert-danger p-2">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="row g-3 mb-3">
                        <div className="col-md-6">
                            <label className="form-label">First Name *</label>
                            <input type="text" className="form-control" name="firstName" value={formData.firstName} onChange={handleChange} required />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">Last Name *</label>
                            <input type="text" className="form-control" name="lastName" value={formData.lastName} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="row g-3 mb-3">
                        <div className="col-md-6">
                            <label className="form-label">Email Address *</label>
                            <input type="email" className="form-control" name="email" value={formData.email} onChange={handleChange} required />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">Phone Number *</label>
                            <input type="text" className="form-control" name="phone" value={formData.phone} onChange={handleChange} required minLength="10" maxLength="15" />
                        </div>
                    </div>

                    <h5 className="fw-bold mt-4 mb-3 pb-2 border-bottom">Employment Details</h5>
                    <div className="row g-3 mb-3">
                        <div className="col-md-4">
                            <label className="form-label">Employee ID</label>
                            <input type="text" className="form-control" name="empId" value={formData.empId} onChange={handleChange} placeholder="e.g. EMP100" />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label">Joining Date</label>
                            <input type="date" className="form-control" name="joiningDate" value={formData.joiningDate} onChange={handleChange} />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label">Gender</label>
                            <select className="form-select" name="gender" value={formData.gender} onChange={handleChange}>
                                <option value="">Select Gender...</option>
                                <option value="MALE">Male</option>
                                <option value="FEMALE">Female</option>
                                <option value="OTHER">Other</option>
                            </select>
                        </div>
                    </div>

                    <div className="row g-3 mb-3">
                        <div className="col-md-4">
                            <label className="form-label">Date of Birth</label>
                            <input type="date" className="form-control" name="dob" value={formData.dob} onChange={handleChange} />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label">Specialization</label>
                            <input type="text" className="form-control" name="specialization" value={formData.specialization} onChange={handleChange} placeholder="e.g. Cardiology" />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label">Qualification</label>
                            <input type="text" className="form-control" name="qualification" value={formData.qualification} onChange={handleChange} placeholder="e.g. MBBS, MD" />
                        </div>
                    </div>

                    <h5 className="fw-bold mt-4 mb-3 pb-2 border-bottom">Contact & Emergency</h5>
                    <div className="row g-3 mb-3">
                        <div className="col-md-6">
                            <label className="form-label">Residential Address</label>
                            <input type="text" className="form-control" name="address" value={formData.address} onChange={handleChange} />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">Emergency Contact Phone</label>
                            <input type="text" className="form-control" name="emergencyContact" value={formData.emergencyContact} onChange={handleChange} />
                        </div>
                    </div>

                    <div className="row g-3 mb-4">
                        <div className="col-md-6">
                            <label className="form-label">Department</label>
                            <select className="form-select" name="departmentId" value={formData.departmentId} onChange={handleChange} required>
                                <option value="">Select Department...</option>
                                {departments.map(dept => (
                                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-6">
                            <label className="form-label">Role</label>
                            <select className="form-select" name="roleId" value={formData.roleId} onChange={handleChange} required>
                                <option value="">Select Role...</option>
                                {roles.map(role => (
                                    <option key={role.id} value={role.id}>{role.title}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="d-grid mt-4">
                        <button type="submit" className="btn btn-primary py-2 fw-bold">
                            {isEdit ? 'Update Staff Member' : 'Save Staff Member'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default StaffForm;
