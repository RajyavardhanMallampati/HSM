package com.hospitalstaff.config;

import com.hospitalstaff.entity.*;
import com.hospitalstaff.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Component
public class DemoDataInitializer implements CommandLineRunner {

    @Autowired private AdminRepository adminRepository;
    @Autowired private DepartmentRepository departmentRepository;
    @Autowired private RoleRepository roleRepository;
    @Autowired private StaffRepository staffRepository;
    @Autowired private ShiftRepository shiftRepository;
    @Autowired private PayrollRepository payrollRepository;
    @Autowired private LeaveRequestRepository leaveRequestRepository;
    @Autowired private AttendanceRepository attendanceRepository;
    @Autowired private NotificationRepository notificationRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (adminRepository.count() == 0) {
            System.out.println("Inserting demo data...");

            // 1. Admin
            Admin admin = new Admin();
            admin.setUsername("admin");
            admin.setPasswordHash(passwordEncoder.encode("admin123"));
            adminRepository.save(admin);

            // 2. Departments
            Department d1 = new Department(); d1.setName("Cardiology");
            Department d2 = new Department(); d2.setName("Neurology");
            Department d3 = new Department(); d3.setName("Emergency");
            departmentRepository.save(d1); departmentRepository.save(d2); departmentRepository.save(d3);

            // 3. Roles
            Role r1 = new Role(); r1.setTitle("Doctor");
            Role r2 = new Role(); r2.setTitle("Nurse");
            Role r3 = new Role(); r3.setTitle("Receptionist");
            Role r4 = new Role(); r4.setTitle("Lab Technician");
            Role r5 = new Role(); r5.setTitle("Pharmacist");
            Role r6 = new Role(); r6.setTitle("Administrator");
            roleRepository.save(r1); roleRepository.save(r2); roleRepository.save(r3);
            roleRepository.save(r4); roleRepository.save(r5); roleRepository.save(r6);

            // 4. Staff
            Staff s1 = new Staff(); s1.setFirstName("John"); s1.setLastName("Doe"); s1.setEmail("john.doe@hospital.com"); s1.setPhone("1234567890"); s1.setDepartment(d1); s1.setRole(r1);
            s1.setEmpId("EMP001"); s1.setGender(Staff.Gender.MALE); s1.setDob(LocalDate.of(1985, 5, 20)); s1.setJoiningDate(LocalDate.of(2015, 8, 1));
            s1.setAddress("123 Med St, City"); s1.setEmergencyContact("0987654321"); s1.setSpecialization("Cardiothoracic"); s1.setQualification("MD, FACS");

            Staff s2 = new Staff(); s2.setFirstName("Jane"); s2.setLastName("Smith"); s2.setEmail("jane.s@hospital.com"); s2.setPhone("1234567891"); s2.setDepartment(d2); s2.setRole(r1);
            s2.setEmpId("EMP002"); s2.setGender(Staff.Gender.FEMALE); s2.setDob(LocalDate.of(1988, 3, 10)); s2.setJoiningDate(LocalDate.of(2018, 1, 15));
            s2.setAddress("456 Care Ln, Town"); s2.setEmergencyContact("0987654322"); s2.setSpecialization("Neurosurgeon"); s2.setQualification("DO");

            Staff s3 = new Staff(); s3.setFirstName("Emily"); s3.setLastName("Davis"); s3.setEmail("emily.d@hospital.com"); s3.setPhone("1234567892"); s3.setDepartment(d3); s3.setRole(r2);
            s3.setEmpId("EMP003"); s3.setGender(Staff.Gender.FEMALE); s3.setDob(LocalDate.of(1992, 11, 5)); s3.setJoiningDate(LocalDate.of(2020, 6, 1));
            s3.setAddress("789 Nurse Blvd, City"); s3.setEmergencyContact("0987654323");

            Staff s4 = new Staff(); s4.setFirstName("Michael"); s4.setLastName("Brown"); s4.setEmail("mike.b@hospital.com"); s4.setPhone("1234567893"); s4.setDepartment(d1); s4.setRole(r2);
            s4.setEmpId("EMP004"); s4.setGender(Staff.Gender.MALE); s4.setDob(LocalDate.of(1990, 7, 22)); s4.setJoiningDate(LocalDate.of(2021, 2, 14));

            Staff s5 = new Staff(); s5.setFirstName("Sarah"); s5.setLastName("Wilson"); s5.setEmail("sarah.w@hospital.com"); s5.setPhone("1234567894"); s5.setDepartment(d3); s5.setRole(r3);
            s5.setEmpId("EMP005"); s5.setGender(Staff.Gender.FEMALE); s5.setDob(LocalDate.of(1995, 9, 30)); s5.setJoiningDate(LocalDate.of(2022, 11, 1));

            staffRepository.save(s1); staffRepository.save(s2); staffRepository.save(s3); staffRepository.save(s4); staffRepository.save(s5);

            // 5. Shifts
            Shift sh1 = new Shift(); sh1.setStaff(s1); sh1.setShiftDate(LocalDate.now()); sh1.setShiftType(Shift.ShiftType.MORNING);
            Shift sh2 = new Shift(); sh2.setStaff(s2); sh2.setShiftDate(LocalDate.now()); sh2.setShiftType(Shift.ShiftType.NIGHT);
            Shift sh3 = new Shift(); sh3.setStaff(s3); sh3.setShiftDate(LocalDate.now()); sh3.setShiftType(Shift.ShiftType.EVENING);
            shiftRepository.save(sh1); shiftRepository.save(sh2); shiftRepository.save(sh3);

            // 6. Payroll
            Payroll p1 = new Payroll(); p1.setStaff(s1); p1.setMonth("March 2024"); p1.setBasicSalary(new BigDecimal("9000.00")); p1.setAllowances(new BigDecimal("1000.00")); p1.setDeductions(new BigDecimal("500.00")); p1.setAmount(new BigDecimal("9500.00")); p1.setNetSalary(new BigDecimal("9500.00")); p1.setStatus(Payroll.PayrollStatus.PAID);
            Payroll p2 = new Payroll(); p2.setStaff(s2); p2.setMonth("March 2024"); p2.setBasicSalary(new BigDecimal("8500.00")); p2.setAllowances(new BigDecimal("800.00")); p2.setDeductions(new BigDecimal("200.00")); p2.setAmount(new BigDecimal("9100.00")); p2.setNetSalary(new BigDecimal("9100.00")); p2.setStatus(Payroll.PayrollStatus.UNPAID);
            payrollRepository.save(p1); payrollRepository.save(p2);

            // 7. Leave Requests
            LeaveRequest l1 = new LeaveRequest(); l1.setStaff(s1); l1.setStartDate(LocalDate.now().plusDays(2)); l1.setEndDate(LocalDate.now().plusDays(5)); l1.setLeaveType(LeaveRequest.LeaveType.CASUAL); l1.setStatus(LeaveRequest.LeaveStatus.PENDING); l1.setReason("Family vacation");
            LeaveRequest l2 = new LeaveRequest(); l2.setStaff(s3); l2.setStartDate(LocalDate.now().minusDays(1)); l2.setEndDate(LocalDate.now().plusDays(1)); l2.setLeaveType(LeaveRequest.LeaveType.SICK); l2.setStatus(LeaveRequest.LeaveStatus.APPROVED); l2.setReason("Viral fever");
            leaveRequestRepository.save(l1); leaveRequestRepository.save(l2);

            // 8. Attendance
            Attendance a1 = new Attendance(); a1.setStaff(s1); a1.setDate(LocalDate.now()); a1.setStatus(Attendance.AttendanceStatus.PRESENT); a1.setCheckInTime(LocalDateTime.now().minusHours(4));
            Attendance a2 = new Attendance(); a2.setStaff(s2); a2.setDate(LocalDate.now()); a2.setStatus(Attendance.AttendanceStatus.PRESENT); a2.setCheckInTime(LocalDateTime.now().minusHours(3));
            Attendance a3 = new Attendance(); a3.setStaff(s4); a3.setDate(LocalDate.now()); a3.setStatus(Attendance.AttendanceStatus.ABSENT);
            attendanceRepository.save(a1); attendanceRepository.save(a2); attendanceRepository.save(a3);

            // 9. Notifications
            Notification n1 = new Notification(); n1.setMessage("System successfully initialized with extended schema.");
            Notification n2 = new Notification(); n2.setMessage("Pending leave request for John Doe requires approval.");
            notificationRepository.save(n1); notificationRepository.save(n2);

            System.out.println("Demo data inserted successfully!");
        }
    }
}
