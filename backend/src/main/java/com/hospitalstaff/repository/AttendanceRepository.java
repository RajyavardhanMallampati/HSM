package com.hospitalstaff.repository;

import com.hospitalstaff.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByStaffId(Long staffId);
    Optional<Attendance> findByStaffIdAndDate(Long staffId, LocalDate date);
}
