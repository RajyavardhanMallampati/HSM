package com.hospitalstaff.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class PayrollDTO {
    private Long id;

    @NotNull(message = "Staff ID is required")
    private Long staffId;
    private String staffName;

    @NotBlank(message = "Month is required")
    private String month;

    private BigDecimal amount; // Optional for backward compat
    
    private BigDecimal basicSalary;
    private BigDecimal allowances;
    private BigDecimal deductions;
    private BigDecimal netSalary;

    @NotBlank(message = "Status is required")
    private String status; // PAID, UNPAID
}
