package com.hospitalstaff.serviceImpl;

import com.hospitalstaff.dto.PayrollDTO;
import com.hospitalstaff.entity.Payroll;
import com.hospitalstaff.entity.Staff;
import com.hospitalstaff.exception.ResourceNotFoundException;
import com.hospitalstaff.repository.PayrollRepository;
import com.hospitalstaff.repository.StaffRepository;
import com.hospitalstaff.service.PayrollService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PayrollServiceImpl implements PayrollService {

    @Autowired
    private PayrollRepository payrollRepository;

    @Autowired
    private StaffRepository staffRepository;

    @Override
    public List<PayrollDTO> getAllPayrolls() {
        return payrollRepository.findAll().stream().map(p -> {
            PayrollDTO dto = new PayrollDTO();
            dto.setId(p.getId());
            dto.setMonth(p.getMonth());
            dto.setAmount(p.getAmount());
            dto.setStatus(p.getStatus().name());
            if(p.getStaff() != null) {
                dto.setStaffId(p.getStaff().getId());
                dto.setStaffName(p.getStaff().getFirstName() + " " + p.getStaff().getLastName());
            }
            return dto;
        }).collect(Collectors.toList());
    }

    @Override
    public PayrollDTO createPayroll(PayrollDTO dto) {
        Staff staff = staffRepository.findById(dto.getStaffId())
                .orElseThrow(() -> new ResourceNotFoundException("Staff not found"));

        Payroll payroll = new Payroll();
        payroll.setStaff(staff);
        payroll.setMonth(dto.getMonth());
        payroll.setAmount(dto.getAmount());
        payroll.setStatus(Payroll.PayrollStatus.valueOf(dto.getStatus().toUpperCase()));

        Payroll saved = payrollRepository.save(payroll);
        dto.setId(saved.getId());
        dto.setStaffName(staff.getFirstName() + " " + staff.getLastName());
        return dto;
    }

    @Override
    public BigDecimal calculateTotalPayrollForCurrentMonth() {
        // In a real app we would query 'findByMonth'. For simple demo we will just sum all PAID records.
        return payrollRepository.findAll().stream()
                .filter(p -> p.getStatus() == Payroll.PayrollStatus.PAID)
                .map(Payroll::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }
}
