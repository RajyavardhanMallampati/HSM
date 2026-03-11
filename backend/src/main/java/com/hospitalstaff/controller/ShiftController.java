package com.hospitalstaff.controller;

import com.hospitalstaff.dto.ShiftDTO;
import com.hospitalstaff.service.ShiftService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shifts")
@CrossOrigin(origins = "http://localhost:3000")
public class ShiftController {

    @Autowired
    private ShiftService shiftService;

    @GetMapping
    public ResponseEntity<List<ShiftDTO>> getAllShifts() {
        return ResponseEntity.ok(shiftService.getAllShifts());
    }

    @PostMapping
    public ResponseEntity<ShiftDTO> createShift(@Valid @RequestBody ShiftDTO dto) {
        return new ResponseEntity<>(shiftService.createShift(dto), HttpStatus.CREATED);
    }
}
