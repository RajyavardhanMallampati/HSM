package com.hospitalstaff.dto;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class AttendanceDTO {
    private Long id;
    private Long staffId;
    private String staffName;
    private LocalDate date;
    private String status;
    private LocalDateTime checkInTime;
    private LocalDateTime checkOutTime;
}
