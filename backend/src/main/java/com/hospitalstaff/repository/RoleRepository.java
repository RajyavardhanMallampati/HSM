package com.hospitalstaff.repository;

import com.hospitalstaff.entity.Role;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RoleRepository extends JpaRepository<Role, Long> {
}
