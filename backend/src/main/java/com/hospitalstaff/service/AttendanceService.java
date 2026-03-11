package com.hospitalstaff.service;

import com.hospitalstaff.dto.AttendanceDTO;
import java.time.LocalDate;
import java.util.List;

public interface AttendanceService {
    List<AttendanceDTO> getAllAttendance();
    AttendanceDTO markAttendance(AttendanceDTO attendanceDTO);
    List<AttendanceDTO> getAttendanceByStaff(Long staffId);
}
