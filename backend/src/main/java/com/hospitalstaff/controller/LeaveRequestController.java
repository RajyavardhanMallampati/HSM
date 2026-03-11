package com.hospitalstaff.controller;

import com.hospitalstaff.dto.LeaveRequestDTO;
import com.hospitalstaff.service.LeaveRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
public class LeaveRequestController {

    @Autowired
    private LeaveRequestService leaveRequestService;

    @GetMapping
    public ResponseEntity<List<LeaveRequestDTO>> getAllLeaves() {
        return ResponseEntity.ok(leaveRequestService.getAllLeaves());
    }

    @PostMapping
    public ResponseEntity<LeaveRequestDTO> submitLeave(@RequestBody LeaveRequestDTO dto) {
        return ResponseEntity.ok(leaveRequestService.submitLeave(dto));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<LeaveRequestDTO> updateLeaveStatus(@PathVariable Long id, @RequestParam String status) {
        return ResponseEntity.ok(leaveRequestService.updateLeaveStatus(id, status));
    }
}
