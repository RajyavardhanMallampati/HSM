package com.hospitalstaff.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Data
public class Staff {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "First name is required")
    @Column(nullable = false, length = 50)
    private String firstName;
    
    @NotBlank(message = "Last name is required")
    @Column(nullable = false, length = 50)
    private String lastName;

    @Email(message = "Invalid email format")
    @NotBlank(message = "Email is required")
    @Column(unique = true, nullable = false, length = 100)
    private String email;

    @NotBlank(message = "Phone number is required")
    @Size(min = 10, max = 15, message = "Phone must be between 10 and 15 digits")
    @Column(nullable = false, length = 15)
    private String phone;

    @Column(unique = true, length = 20)
    private String empId;

    private String profilePhoto; // URL or placeholder path

    @Enumerated(EnumType.STRING)
    private Gender gender;

    private LocalDate dob;
    private LocalDate joiningDate;
    
    @Column(length = 255)
    private String address;
    
    @Column(length = 15)
    private String emergencyContact;
    
    private String specialization; // For doctors
    private String qualification;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "department_id")
    private Department department;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "role_id")
    private Role role;

    public enum Gender {
        MALE, FEMALE, OTHER
    }
}
