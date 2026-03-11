package com.hospitalstaff.repository;

import com.hospitalstaff.entity.Staff;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface StaffRepository extends JpaRepository<Staff, Long> {
    boolean existsByEmail(String email);

    @Query("SELECT s FROM Staff s WHERE " +
           "(:query IS NULL OR LOWER(s.firstName) LIKE LOWER(CONCAT('%', :query, '%')) " +
           "OR LOWER(s.lastName) LIKE LOWER(CONCAT('%', :query, '%')) " +
           "OR LOWER(s.empId) LIKE LOWER(CONCAT('%', :query, '%'))) " +
           "AND (:departmentId IS NULL OR s.department.id = :departmentId) " +
           "AND (:roleId IS NULL OR s.role.id = :roleId)")
    Page<Staff> searchStaff(@Param("query") String query, 
                            @Param("departmentId") Long departmentId, 
                            @Param("roleId") Long roleId, 
                            Pageable pageable);
}
