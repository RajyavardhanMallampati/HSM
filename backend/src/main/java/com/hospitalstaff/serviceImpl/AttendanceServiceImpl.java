package com.hospitalstaff.serviceImpl;

import com.hospitalstaff.dto.AttendanceDTO;
import com.hospitalstaff.entity.Attendance;
import com.hospitalstaff.entity.Staff;
import com.hospitalstaff.exception.ResourceNotFoundException;
import com.hospitalstaff.repository.AttendanceRepository;
import com.hospitalstaff.repository.StaffRepository;
import com.hospitalstaff.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AttendanceServiceImpl implements AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Autowired
    private StaffRepository staffRepository;

    @Override
    public List<AttendanceDTO> getAllAttendance() {
        return attendanceRepository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Override
    public AttendanceDTO markAttendance(AttendanceDTO dto) {
        Staff staff = staffRepository.findById(dto.getStaffId())
                .orElseThrow(() -> new ResourceNotFoundException("Staff not found"));

        Attendance attendance = attendanceRepository.findByStaffIdAndDate(staff.getId(), dto.getDate())
                .orElse(new Attendance());

        attendance.setStaff(staff);
        attendance.setDate(dto.getDate());
        attendance.setStatus(Attendance.AttendanceStatus.valueOf(dto.getStatus()));
        
        if (dto.getStatus().equals("PRESENT") && attendance.getCheckInTime() == null) {
            attendance.setCheckInTime(LocalDateTime.now());
        }

        return mapToDTO(attendanceRepository.save(attendance));
    }

    @Override
    public List<AttendanceDTO> getAttendanceByStaff(Long staffId) {
        return attendanceRepository.findByStaffId(staffId).stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    private AttendanceDTO mapToDTO(Attendance attendance) {
        AttendanceDTO dto = new AttendanceDTO();
        dto.setId(attendance.getId());
        dto.setStaffId(attendance.getStaff().getId());
        dto.setStaffName(attendance.getStaff().getFirstName() + " " + attendance.getStaff().getLastName());
        dto.setDate(attendance.getDate());
        dto.setStatus(attendance.getStatus().name());
        dto.setCheckInTime(attendance.getCheckInTime());
        dto.setCheckOutTime(attendance.getCheckOutTime());
        return dto;
    }
}
