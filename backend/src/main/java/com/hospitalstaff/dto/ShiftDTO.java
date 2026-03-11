package com.hospitalstaff.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.time.LocalDate;

@Data
public class ShiftDTO {
    private Long id;

    @NotNull(message = "Staff ID is required")
    private Long staffId;
    private String staffName;

    @NotNull(message = "Shift date is required")
    private LocalDate shiftDate;

    @NotBlank(message = "Shift type is required")
    private String shiftType; // MORNING, EVENING, NIGHT
}
