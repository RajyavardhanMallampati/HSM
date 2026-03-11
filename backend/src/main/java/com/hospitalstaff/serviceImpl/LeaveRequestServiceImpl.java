package com.hospitalstaff.serviceImpl;

import com.hospitalstaff.dto.LeaveRequestDTO;
import com.hospitalstaff.entity.LeaveRequest;
import com.hospitalstaff.entity.Staff;
import com.hospitalstaff.exception.ResourceNotFoundException;
import com.hospitalstaff.repository.LeaveRequestRepository;
import com.hospitalstaff.repository.StaffRepository;
import com.hospitalstaff.service.LeaveRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class LeaveRequestServiceImpl implements LeaveRequestService {

    @Autowired
    private LeaveRequestRepository leaveRequestRepository;

    @Autowired
    private StaffRepository staffRepository;

    @Override
    public List<LeaveRequestDTO> getAllLeaves() {
        return leaveRequestRepository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Override
    public LeaveRequestDTO submitLeave(LeaveRequestDTO dto) {
        Staff staff = staffRepository.findById(dto.getStaffId())
                .orElseThrow(() -> new ResourceNotFoundException("Staff not found"));

        LeaveRequest leave = new LeaveRequest();
        leave.setStaff(staff);
        leave.setStartDate(dto.getStartDate());
        leave.setEndDate(dto.getEndDate());
        leave.setLeaveType(LeaveRequest.LeaveType.valueOf(dto.getLeaveType()));
        leave.setStatus(LeaveRequest.LeaveStatus.PENDING);
        leave.setReason(dto.getReason());

        return mapToDTO(leaveRequestRepository.save(leave));
    }

    @Override
    public LeaveRequestDTO updateLeaveStatus(Long id, String status) {
        LeaveRequest leave = leaveRequestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Leave request not found"));
        leave.setStatus(LeaveRequest.LeaveStatus.valueOf(status));
        return mapToDTO(leaveRequestRepository.save(leave));
    }

    private LeaveRequestDTO mapToDTO(LeaveRequest leave) {
        LeaveRequestDTO dto = new LeaveRequestDTO();
        dto.setId(leave.getId());
        dto.setStaffId(leave.getStaff().getId());
        dto.setStaffName(leave.getStaff().getFirstName() + " " + leave.getStaff().getLastName());
        dto.setStartDate(leave.getStartDate());
        dto.setEndDate(leave.getEndDate());
        dto.setLeaveType(leave.getLeaveType().name());
        dto.setStatus(leave.getStatus().name());
        dto.setReason(leave.getReason());
        return dto;
    }
}
