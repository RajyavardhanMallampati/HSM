package com.hospitalstaff.service;

import com.hospitalstaff.dto.DepartmentDTO;
import java.util.List;

public interface DepartmentService {
    List<DepartmentDTO> getAllDepartments();
    DepartmentDTO createDepartment(DepartmentDTO dto);
    long countTotalDepartments();
    void deleteDepartment(Long id);
}
