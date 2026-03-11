package com.hospitalstaff.service;

import com.hospitalstaff.dto.RoleDTO;
import java.util.List;

public interface RoleService {
    List<RoleDTO> getAllRoles();
    RoleDTO createRole(RoleDTO dto);
}
