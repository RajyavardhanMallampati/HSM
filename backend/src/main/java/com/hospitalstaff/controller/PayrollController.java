package com.hospitalstaff.controller;

import com.hospitalstaff.dto.PayrollDTO;
import com.hospitalstaff.service.PayrollService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payroll")
@CrossOrigin(origins = "http://localhost:3000")
public class PayrollController {

    @Autowired
    private PayrollService payrollService;

    @GetMapping
    public ResponseEntity<List<PayrollDTO>> getAllPayrolls() {
        return ResponseEntity.ok(payrollService.getAllPayrolls());
    }

    @PostMapping
    public ResponseEntity<PayrollDTO> createPayroll(@Valid @RequestBody PayrollDTO dto) {
        return new ResponseEntity<>(payrollService.createPayroll(dto), HttpStatus.CREATED);
    }
}
