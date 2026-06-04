package com.atharv.Online_Corporate_InsuranceAI.controller;

import com.atharv.Online_Corporate_InsuranceAI.entity.*;
import com.atharv.Online_Corporate_InsuranceAI.repository.*;
import com.atharv.Online_Corporate_InsuranceAI.service.AgentService;
import com.atharv.Online_Corporate_InsuranceAI.service.AppointmentService;
import com.atharv.Online_Corporate_InsuranceAI.service.PolicyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import com.atharv.Online_Corporate_InsuranceAI.Dto.PolicyDetailsDto;
import com.atharv.Online_Corporate_InsuranceAI.service.UserPolicyService;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    @Autowired
    private AgentService agentService;

    @Autowired
    private PolicyService policyService;

    @Autowired
    private AgentRepository agentRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private PolicyRepository policyRepo;

    @Autowired
    private AppointmentRepository appointmentRepo;

    @Autowired
    private AppointmentService appointmentService;
    
    @Autowired
    private UserPolicyService userPolicyService;


    // ✅ 1️⃣ Dashboard summary
    @GetMapping("/summary")
    public ResponseEntity<Map<String, Long>> getSummary() {
        Map<String, Long> summary = new HashMap<>();
        summary.put("totalAgents", agentRepo.count());
        summary.put("totalCustomers", userRepo.count());
        summary.put("totalPolicies", policyRepo.count());
        summary.put("totalAppointments", appointmentRepo.count());
        return ResponseEntity.ok(summary);
    }
    
    // ✅ 6️⃣ Policy-wise customers + count (ADMIN VIEW)
    @GetMapping("/policies/{policyId}/customers")
    public ResponseEntity<PolicyDetailsDto> getPolicyCustomersForAdmin(@PathVariable Long policyId) {
        PolicyDetailsDto details = userPolicyService.getPolicyDetailsForAdmin(policyId);
        return ResponseEntity.ok(details);
    }

    // Alias to match frontend (/details)
    @GetMapping("/policies/{policyId}/details")
    public ResponseEntity<PolicyDetailsDto> getPolicyDetailsForAdmin_alias(@PathVariable Long policyId) {
        PolicyDetailsDto details = userPolicyService.getPolicyDetailsForAdmin(policyId);
        return ResponseEntity.ok(details);
    }


    // ✅ 2️⃣ Agent Management
    @GetMapping("/agents")
    public ResponseEntity<List<Agent>> getAllAgents() {
        return ResponseEntity.ok(agentService.getAllAgents());
    }

    @PostMapping("/agents")
    public ResponseEntity<Agent> addAgent(@RequestBody Agent agent) {
        return ResponseEntity.ok(agentService.addAgent(agent));
    }

    @PutMapping("/agents/{id}")
    public ResponseEntity<Agent> updateAgent(@PathVariable Long id, @RequestBody Agent agent) {
        agent.setId(id);
        return ResponseEntity.ok(agentService.addAgent(agent));
    }

    @DeleteMapping("/agents/{id}")
    public ResponseEntity<Void> deleteAgent(@PathVariable Long id) {
        agentService.deleteAgent(id);
        return ResponseEntity.noContent().build();
    }

    // ✅ 3️⃣ Policy Management
    @GetMapping("/policies")
    public ResponseEntity<List<Policy>> getAllPolicies() {
        return ResponseEntity.ok(policyRepo.findAll());
    }

    @PostMapping("/policies")
    public ResponseEntity<Policy> addPolicy(@RequestBody Policy policy) {
        return ResponseEntity.ok(policyService.addPolicy(policy));
    }

    @PutMapping("/policies/{id}")
    public ResponseEntity<Policy> updatePolicy(@PathVariable Long id, @RequestBody Policy policy) {
        return ResponseEntity.ok(policyService.updatePolicy(id, policy));
    }

    @DeleteMapping("/policies/{id}")
    public ResponseEntity<Void> deletePolicy(@PathVariable Long id) {
        policyService.deletePolicy(id);
        return ResponseEntity.noContent().build();
    }

    // ✅ 4️⃣ User Management
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userRepo.findAll());
    }

    // NEW ✅ Delete user endpoint
    @DeleteMapping("/users/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        Optional<User> userOpt = userRepo.findById(id);
        if (userOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = userOpt.get();

        // user.getRole() returns Role enum (see your Role enum).
        // Prevent deleting ADMIN users as a safeguard — compare against Role.ADMIN
        Role role = user.getRole();
        if (role != null && role == Role.ADMIN) {
            Map<String, String> body = Map.of("error", "Admin accounts cannot be deleted");
            return ResponseEntity.status(403).body(body);
        }

        userRepo.delete(user);
        return ResponseEntity.noContent().build();
    }

    // ✅ 5️⃣ Appointment Management
    @GetMapping("/appointments")
    public ResponseEntity<List<Map<String, Object>>> getAllAppointments() {
        List<Appointment> appointments = appointmentService.getAllAppointments();
        List<Map<String, Object>> response = new ArrayList<>();

        for (Appointment a : appointments) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", a.getId());
            map.put("date", a.getAppointmentDate());
            map.put("timeSlot", a.getTimeSlot());
            map.put("reason", a.getReason());
            map.put("status", a.getStatus().toString());
            map.put("customer", userRepo.findById(a.getCustomerId()).orElse(null));
            map.put("agent", agentRepo.findById(a.getAgentId()).orElse(null));
            response.add(map);
        }

        return ResponseEntity.ok(response);
    }

    @PutMapping("/appointments/{id}/status")
    public ResponseEntity<?> updateAppointmentStatus(
            @PathVariable Long id,
            @RequestParam("status") String status
    ) {
        try {
            // Normalize to uppercase before saving
            AppointmentStatus newStatus = AppointmentStatus.valueOf(status.toUpperCase());
            appointmentService.updateStatus(id, newStatus);
            return ResponseEntity.ok(Map.of("message", "Appointment status updated successfully!"));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid status value: " + status));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "Failed to update appointment status"));
        }
    }

    @DeleteMapping("/appointments/{id}")
    public ResponseEntity<?> deleteAppointment(@PathVariable Long id) {
        appointmentService.cancelAppointment(id);
        return ResponseEntity.ok(Map.of("message", "Appointment deleted (cancelled) successfully"));
    }
}
