package com.hospitalstaff.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;
import java.time.LocalDate;

@Data
public class StaffDTO {
    private Long id;

    @NotBlank(message = "First name is required")
    private String firstName;

    @NotBlank(message = "Last name is required")
    private String lastName;

    @Email(message = "Invalid email format")
    @NotBlank(message = "Email is required")
    private String email;

    @NotBlank(message = "Phone is required")
    @Size(min = 10, max = 15, message = "Phone must be between 10 and 15 characters")
    private String phone;

    private String empId;
    private String profilePhoto;
    private String gender;
    private LocalDate dob;
    private LocalDate joiningDate;
    private String address;
    private String emergencyContact;
    private String specialization;
    private String qualification;

    private Long departmentId;
    private String departmentName; // Useful for read operations

    private Long roleId;
    private String roleTitle; // Useful for read operations
}
