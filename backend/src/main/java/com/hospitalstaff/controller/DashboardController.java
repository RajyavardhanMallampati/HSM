package com.hospitalstaff.controller;

import com.hospitalstaff.dto.DashboardDTO;
import com.hospitalstaff.entity.LeaveRequest;
import com.hospitalstaff.repository.DepartmentRepository;
import com.hospitalstaff.repository.RoleRepository;
import com.hospitalstaff.repository.ShiftRepository;
import com.hospitalstaff.repository.StaffRepository;
import com.hospitalstaff.repository.LeaveRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:3000") // Or wherever your frontend is
public class DashboardController {

    @Autowired private StaffRepository staffRepository;
    @Autowired private DepartmentRepository departmentRepository;
    @Autowired private RoleRepository roleRepository;
    @Autowired private ShiftRepository shiftRepository;
    @Autowired private LeaveRequestRepository leaveRequestRepository;

    @GetMapping
    public ResponseEntity<DashboardDTO> getDashboardStats() {
        DashboardDTO dto = new DashboardDTO();
        dto.setTotalStaff(staffRepository.count());
        dto.setTotalDepartments(departmentRepository.count());
        dto.setTotalRoles(roleRepository.count());

        long todayShifts = shiftRepository.findAll().stream()
                .filter(s -> s.getShiftDate() != null && s.getShiftDate().equals(LocalDate.now()))
                .count();
        dto.setTotalShiftsToday(todayShifts);
        
        long doctors = staffRepository.findAll().stream()
                .filter(s -> s.getRole() != null && "Doctor".equalsIgnoreCase(s.getRole().getTitle()))
                .count();
        long nurses = staffRepository.findAll().stream()
                .filter(s -> s.getRole() != null && "Nurse".equalsIgnoreCase(s.getRole().getTitle()))
                .count();
                
        dto.setTotalDoctors(doctors);
        dto.setTotalNurses(nurses);
        
        long pendingLeaves = leaveRequestRepository.findByStatus(LeaveRequest.LeaveStatus.PENDING).size();
        dto.setPendingLeaveRequests(pendingLeaves);

        return ResponseEntity.ok(dto);
    }
}
