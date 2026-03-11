package com.hospitalstaff.service;

import com.hospitalstaff.dto.LeaveRequestDTO;
import java.util.List;

public interface LeaveRequestService {
    List<LeaveRequestDTO> getAllLeaves();
    LeaveRequestDTO submitLeave(LeaveRequestDTO leaveDTO);
    LeaveRequestDTO updateLeaveStatus(Long id, String status);
}
