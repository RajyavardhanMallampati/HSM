package com.hospitalstaff.service;

import com.hospitalstaff.dto.PayrollDTO;
import java.util.List;
import java.math.BigDecimal;

public interface PayrollService {
    List<PayrollDTO> getAllPayrolls();
    PayrollDTO createPayroll(PayrollDTO dto);
    BigDecimal calculateTotalPayrollForCurrentMonth();
}
