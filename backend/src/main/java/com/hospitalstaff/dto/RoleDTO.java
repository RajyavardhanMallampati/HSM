package com.hospitalstaff.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class RoleDTO {
    private Long id;

    @NotBlank(message = "Role title is required")
    private String title;
}
