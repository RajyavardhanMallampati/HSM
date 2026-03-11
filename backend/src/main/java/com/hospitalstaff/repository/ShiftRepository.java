package com.hospitalstaff.repository;

import com.hospitalstaff.entity.Shift;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface ShiftRepository extends JpaRepository<Shift, Long> {
    List<Shift> findByShiftDate(LocalDate date);
    List<Shift> findByStaffId(Long staffId);
}
