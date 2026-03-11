package com.hospitalstaff.service;

import com.hospitalstaff.dto.StaffDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.List;

public interface StaffService {
    List<StaffDTO> getAllStaff();
    StaffDTO getStaffById(Long id);
    StaffDTO createStaff(StaffDTO staffDTO);
    StaffDTO updateStaff(Long id, StaffDTO staffDTO);
    void deleteStaff(Long id);
    
    // New Feature: Search & Pagination
    Page<StaffDTO> searchStaff(String query, Long departmentId, Long roleId, Pageable pageable);
    long countTotalStaff();
}
