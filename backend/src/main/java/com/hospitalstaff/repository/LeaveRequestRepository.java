package com.hospitalstaff.repository;

import com.hospitalstaff.entity.LeaveRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, Long> {
    List<LeaveRequest> findByStaffId(Long staffId);
    List<LeaveRequest> findByStatus(LeaveRequest.LeaveStatus status);
}
