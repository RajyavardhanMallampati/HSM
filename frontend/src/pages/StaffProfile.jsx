import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { ArrowLeft, Edit, Phone, Mail, MapPin, Briefcase, Award, User as UserIcon } from 'lucide-react';

const StaffProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [staff, setStaff] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStaff = async () => {
            try {
                const res = await api.get(`/staff/${id}`);
                setStaff(res.data);
                setLoading(false);
            } catch (err) {
                console.error("Failed to load staff details", err);
                setLoading(false);
            }
        };
        fetchStaff();
    }, [id]);

    if (loading) return <div className="text-center p-5">Loading profile...</div>;
    if (!staff) return <div className="text-center p-5 text-danger">Staff member not found.</div>;

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <button className="btn btn-link text-decoration-none mb-3 px-0 d-flex align-items-center gap-2" onClick={() => navigate('/staff')}>
                <ArrowLeft size={18} /> Back to Directory
            </button>
            
            <div className="card shadow-sm border-0 mb-4 overflow-hidden">
                <div className="bg-primary text-white p-4 p-md-5 d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3" style={{ background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)' }}>
                    <div className="d-flex align-items-center gap-4">
                        <div className="bg-white text-primary rounded-circle d-flex align-items-center justify-content-center shadow" style={{ width: '100px', height: '100px' }}>
                            {staff.profilePhoto ? (
                                <img src={staff.profilePhoto} alt="Profile" className="w-100 h-100 rounded-circle object-fit-cover" />
                            ) : (
                                <UserIcon size={50} />
                            )}
                        </div>
                        <div>
                            <h2 className="fw-bold mb-1">{staff.firstName} {staff.lastName}</h2>
                            <p className="mb-0 opacity-75">{staff.roleTitle || 'No Role Assigned'} • {staff.departmentName || 'No Department'}</p>
                            {staff.empId && <span className="badge bg-white text-primary mt-2 shadow-sm">{staff.empId}</span>}
                        </div>
                    </div>
                    <div>
                        <button className="btn btn-light shadow-sm" onClick={() => navigate(`/staff/edit/${staff.id}`)}>
                            <Edit size={16} className="me-2" /> Edit Profile
                        </button>
                    </div>
                </div>

                <div className="card-body p-4 p-md-5">
                    <div className="row g-5">
                        <div className="col-md-6">
                            <h5 className="fw-bold mb-4 border-bottom pb-2">Contact Information</h5>
                            <ul className="list-unstyled">
                                <li className="mb-3 d-flex align-items-start gap-3">
                                    <Mail className="text-muted" size={20} />
                                    <div>
                                        <div className="text-muted small text-uppercase">Email Address</div>
                                        <div>{staff.email}</div>
                                    </div>
                                </li>
                                <li className="mb-3 d-flex align-items-start gap-3">
                                    <Phone className="text-muted" size={20} />
                                    <div>
                                        <div className="text-muted small text-uppercase">Phone Number</div>
                                        <div>{staff.phone}</div>
                                    </div>
                                </li>
                                <li className="mb-3 d-flex align-items-start gap-3">
                                    <MapPin className="text-muted" size={20} />
                                    <div>
                                        <div className="text-muted small text-uppercase">Residential Address</div>
                                        <div>{staff.address || 'Not Provided'}</div>
                                    </div>
                                </li>
                                <li className="mb-3 d-flex align-items-start gap-3">
                                    <Phone className="text-danger" size={20} />
                                    <div>
                                        <div className="text-muted small text-uppercase">Emergency Contact</div>
                                        <div>{staff.emergencyContact || 'Not Provided'}</div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        
                        <div className="col-md-6">
                            <h5 className="fw-bold mb-4 border-bottom pb-2">Professional Details</h5>
                            <ul className="list-unstyled">
                                <li className="mb-3 d-flex align-items-start gap-3">
                                    <Briefcase className="text-muted" size={20} />
                                    <div>
                                        <div className="text-muted small text-uppercase">Specialization</div>
                                        <div>{staff.specialization || 'Not Provided'}</div>
                                    </div>
                                </li>
                                <li className="mb-3 d-flex align-items-start gap-3">
                                    <Award className="text-muted" size={20} />
                                    <div>
                                        <div className="text-muted small text-uppercase">Qualifications</div>
                                        <div>{staff.qualification || 'Not Provided'}</div>
                                    </div>
                                </li>
                                <li className="mb-3 d-flex align-items-start gap-3">
                                    <UserIcon className="text-muted" size={20} />
                                    <div>
                                        <div className="text-muted small text-uppercase">Personal Details</div>
                                        <div>Gender: {staff.gender || 'N/A'}</div>
                                        <div>DOB: {staff.dob || 'N/A'}</div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StaffProfile;
