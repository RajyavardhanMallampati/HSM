package com.hospitalstaff.serviceImpl;

import com.hospitalstaff.dto.RoleDTO;
import com.hospitalstaff.entity.Role;
import com.hospitalstaff.repository.RoleRepository;
import com.hospitalstaff.service.RoleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class RoleServiceImpl implements RoleService {

    @Autowired
    private RoleRepository roleRepository;

    @Override
    public List<RoleDTO> getAllRoles() {
        return roleRepository.findAll().stream().map(role -> {
            RoleDTO dto = new RoleDTO();
            dto.setId(role.getId());
            dto.setTitle(role.getTitle());
            return dto;
        }).collect(Collectors.toList());
    }

    @Override
    public RoleDTO createRole(RoleDTO dto) {
        Role role = new Role();
        role.setTitle(dto.getTitle());
        Role savedRole = roleRepository.save(role);

        dto.setId(savedRole.getId());
        return dto;
    }
}
