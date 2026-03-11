package com.hospitalstaff.serviceImpl;

import com.hospitalstaff.dto.ShiftDTO;
import com.hospitalstaff.entity.Shift;
import com.hospitalstaff.entity.Staff;
import com.hospitalstaff.exception.ResourceNotFoundException;
import com.hospitalstaff.repository.ShiftRepository;
import com.hospitalstaff.repository.StaffRepository;
import com.hospitalstaff.service.ShiftService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ShiftServiceImpl implements ShiftService {

    @Autowired
    private ShiftRepository shiftRepository;

    @Autowired
    private StaffRepository staffRepository;

    @Override
    public List<ShiftDTO> getAllShifts() {
        return shiftRepository.findAll().stream().map(shift -> {
            ShiftDTO dto = new ShiftDTO();
            dto.setId(shift.getId());
            dto.setShiftDate(shift.getShiftDate());
            dto.setShiftType(shift.getShiftType().name());
            if (shift.getStaff() != null) {
                dto.setStaffId(shift.getStaff().getId());
                dto.setStaffName(shift.getStaff().getFirstName() + " " + shift.getStaff().getLastName());
            }
            return dto;
        }).collect(Collectors.toList());
    }

    @Override
    public ShiftDTO createShift(ShiftDTO dto) {
        Staff staff = staffRepository.findById(dto.getStaffId())
                .orElseThrow(() -> new ResourceNotFoundException("Staff not found with id: " + dto.getStaffId()));

        // Conflict check: Has this staff already been assigned a shift on this date?
        boolean conflict = shiftRepository.findByStaffId(staff.getId()).stream()
                .anyMatch(s -> s.getShiftDate().equals(dto.getShiftDate()));
        
        if (conflict) {
            throw new IllegalArgumentException("Staff member is already assigned to a shift on " + dto.getShiftDate());
        }

        Shift shift = new Shift();
        shift.setStaff(staff);
        shift.setShiftDate(dto.getShiftDate());
        shift.setShiftType(Shift.ShiftType.valueOf(dto.getShiftType().toUpperCase()));

        Shift savedShift = shiftRepository.save(shift);
        
        dto.setId(savedShift.getId());
        dto.setStaffName(staff.getFirstName() + " " + staff.getLastName());
        return dto;
    }

    @Override
    public long countUpcomingShifts() {
        // Simple logic: return shifts configured for exactly today or in the future
        return shiftRepository.findAll().stream()
                .filter(s -> !s.getShiftDate().isBefore(LocalDate.now()))
                .count();
    }
}
