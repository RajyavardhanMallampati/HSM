package com.hospitalstaff.serviceImpl;

import com.hospitalstaff.dto.StaffDTO;
import com.hospitalstaff.entity.Department;
import com.hospitalstaff.entity.Role;
import com.hospitalstaff.entity.Staff;
import com.hospitalstaff.exception.ResourceNotFoundException;
import com.hospitalstaff.repository.DepartmentRepository;
import com.hospitalstaff.repository.RoleRepository;
import com.hospitalstaff.repository.StaffRepository;
import com.hospitalstaff.service.StaffService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class StaffServiceImpl implements StaffService {

    @Autowired
    private StaffRepository staffRepository;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Override
    public List<StaffDTO> getAllStaff() {
        return staffRepository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Override
    public StaffDTO getStaffById(Long id) {
        Staff staff = staffRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Staff not found with id: " + id));
        return mapToDTO(staff);
    }

    @Override
    public StaffDTO createStaff(StaffDTO staffDTO) {
        Staff staff = mapToEntity(staffDTO);
        Staff savedStaff = staffRepository.save(staff);
        return mapToDTO(savedStaff);
    }

    @Override
    public StaffDTO updateStaff(Long id, StaffDTO staffDTO) {
        Staff existingStaff = staffRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Staff not found with id: " + id));

        existingStaff.setFirstName(staffDTO.getFirstName());
        existingStaff.setLastName(staffDTO.getLastName());
        existingStaff.setEmail(staffDTO.getEmail());
        existingStaff.setPhone(staffDTO.getPhone());

        if (staffDTO.getDepartmentId() != null) {
            Department dept = departmentRepository.findById(staffDTO.getDepartmentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Department not found"));
            existingStaff.setDepartment(dept);
        }

        if (staffDTO.getRoleId() != null) {
            Role role = roleRepository.findById(staffDTO.getRoleId())
                    .orElseThrow(() -> new ResourceNotFoundException("Role not found"));
            existingStaff.setRole(role);
        }

        Staff updatedStaff = staffRepository.save(existingStaff);
        return mapToDTO(updatedStaff);
    }

    @Override
    public void deleteStaff(Long id) {
        staffRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Staff not found with id: " + id));
        staffRepository.deleteById(id);
    }

    @Override
    public long countTotalStaff() {
        return staffRepository.count();
    }

    @Override
    public Page<StaffDTO> searchStaff(String query, Long departmentId, Long roleId, Pageable pageable) {
        Page<Staff> staffPage = staffRepository.searchStaff(query, departmentId, roleId, pageable);
        return staffPage.map(this::mapToDTO);
    }

    private StaffDTO mapToDTO(Staff staff) {
        StaffDTO dto = new StaffDTO();
        dto.setId(staff.getId());
        dto.setFirstName(staff.getFirstName());
        dto.setLastName(staff.getLastName());
        dto.setEmail(staff.getEmail());
        dto.setPhone(staff.getPhone());
        
        dto.setEmpId(staff.getEmpId());
        dto.setProfilePhoto(staff.getProfilePhoto());
        if(staff.getGender() != null) dto.setGender(staff.getGender().name());
        dto.setDob(staff.getDob());
        dto.setJoiningDate(staff.getJoiningDate());
        dto.setAddress(staff.getAddress());
        dto.setEmergencyContact(staff.getEmergencyContact());
        dto.setSpecialization(staff.getSpecialization());
        dto.setQualification(staff.getQualification());

        if (staff.getDepartment() != null) {
            dto.setDepartmentId(staff.getDepartment().getId());
            dto.setDepartmentName(staff.getDepartment().getName());
        }
        if (staff.getRole() != null) {
            dto.setRoleId(staff.getRole().getId());
            dto.setRoleTitle(staff.getRole().getTitle());
        }
        return dto;
    }

    private Staff mapToEntity(StaffDTO dto) {
        Staff staff = new Staff();
        staff.setFirstName(dto.getFirstName());
        staff.setLastName(dto.getLastName());
        staff.setEmail(dto.getEmail());
        staff.setPhone(dto.getPhone());

        staff.setEmpId(dto.getEmpId());
        staff.setProfilePhoto(dto.getProfilePhoto());
        if(dto.getGender() != null) staff.setGender(Staff.Gender.valueOf(dto.getGender()));
        staff.setDob(dto.getDob());
        staff.setJoiningDate(dto.getJoiningDate());
        staff.setAddress(dto.getAddress());
        staff.setEmergencyContact(dto.getEmergencyContact());
        staff.setSpecialization(dto.getSpecialization());
        staff.setQualification(dto.getQualification());

        if (dto.getDepartmentId() != null) {
            Department dept = departmentRepository.findById(dto.getDepartmentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Department not found"));
            staff.setDepartment(dept);
        }

        if (dto.getRoleId() != null) {
            Role role = roleRepository.findById(dto.getRoleId())
                    .orElseThrow(() -> new ResourceNotFoundException("Role not found"));
            staff.setRole(role);
        }
        return staff;
    }
}
