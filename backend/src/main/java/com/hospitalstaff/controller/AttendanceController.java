package com.hospitalstaff.controller;

import com.hospitalstaff.dto.AttendanceDTO;
import com.hospitalstaff.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;

    @GetMapping
    public ResponseEntity<List<AttendanceDTO>> getAllAttendance() {
        return ResponseEntity.ok(attendanceService.getAllAttendance());
    }

    @PostMapping
    public ResponseEntity<AttendanceDTO> markAttendance(@RequestBody AttendanceDTO dto) {
        return ResponseEntity.ok(attendanceService.markAttendance(dto));
    }

    @GetMapping("/staff/{staffId}")
    public ResponseEntity<List<AttendanceDTO>> getAttendanceByStaff(@PathVariable Long staffId) {
        return ResponseEntity.ok(attendanceService.getAttendanceByStaff(staffId));
    }
}
