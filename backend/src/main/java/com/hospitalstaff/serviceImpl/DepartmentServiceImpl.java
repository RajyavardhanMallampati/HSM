package com.hospitalstaff.serviceImpl;

import com.hospitalstaff.dto.DepartmentDTO;
import com.hospitalstaff.entity.Department;
import com.hospitalstaff.repository.DepartmentRepository;
import com.hospitalstaff.service.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class DepartmentServiceImpl implements DepartmentService {

    @Autowired
    private DepartmentRepository departmentRepository;

    @Override
    public List<DepartmentDTO> getAllDepartments() {
        return departmentRepository.findAll().stream().map(dept -> {
            DepartmentDTO dto = new DepartmentDTO();
            dto.setId(dept.getId());
            dto.setName(dept.getName());
            return dto;
        }).collect(Collectors.toList());
    }

    @Override
    public DepartmentDTO createDepartment(DepartmentDTO dto) {
        Department dept = new Department();
        dept.setName(dto.getName());
        Department savedDept = departmentRepository.save(dept);
        
        dto.setId(savedDept.getId());
        return dto;
    }

    @Override
    public long countTotalDepartments() {
        return departmentRepository.count();
    }

    @Override
    public void deleteDepartment(Long id) {
        departmentRepository.deleteById(id);
    }
}
