package com.hospitalstaff.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardDTO {
    private long totalStaff;
    private long totalDepartments;
    private long totalRoles;
    private long totalShiftsToday;
    
    // New fields
    private long totalDoctors;
    private long totalNurses;
    private long pendingLeaveRequests;
}
