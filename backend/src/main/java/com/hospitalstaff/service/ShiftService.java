package com.hospitalstaff.service;

import com.hospitalstaff.dto.ShiftDTO;
import java.util.List;

public interface ShiftService {
    List<ShiftDTO> getAllShifts();
    ShiftDTO createShift(ShiftDTO dto);
    long countUpcomingShifts();
}
