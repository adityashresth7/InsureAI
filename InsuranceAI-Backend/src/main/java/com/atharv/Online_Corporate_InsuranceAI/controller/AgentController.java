package com.atharv.Online_Corporate_InsuranceAI.controller;

import com.atharv.Online_Corporate_InsuranceAI.entity.Agent;
import com.atharv.Online_Corporate_InsuranceAI.entity.AppointmentStatus;
import com.atharv.Online_Corporate_InsuranceAI.entity.PolicyStatus;
import com.atharv.Online_Corporate_InsuranceAI.entity.UserPolicy;
import com.atharv.Online_Corporate_InsuranceAI.repository.UserPolicyRepository;
import com.atharv.Online_Corporate_InsuranceAI.service.AgentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/agent")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class AgentController {

    private final AgentService agentService;
    private final UserPolicyRepository userPolicyRepository;

    // ✅ For customer side agent listing
    @GetMapping("/all")
    public ResponseEntity<?> getAllAgents() {
        return ResponseEntity.ok(agentService.getAllAgents());
    }

    // ✅ Agent Dashboard — profile info
    @GetMapping("/me")
    public ResponseEntity<?> getAgentDetails(Authentication authentication) {
        String username = authentication.getName();
        Agent agent = agentService.getByUsername(username);
        if (agent == null) {
            return ResponseEntity.badRequest().body("Agent not found for username: " + username);
        }
        return ResponseEntity.ok(agent);
    }

    // ✅ Update availability (Available / Not Available)
    @PutMapping("/availability")
    public ResponseEntity<?> updateAvailability(@RequestParam("availability") String availability, Authentication auth) {
        String username = auth.getName();
        Agent agent = agentService.getByUsername(username);
        if (agent == null) {
            return ResponseEntity.badRequest().body("Agent not found!");
        }
        agentService.updateAvailability(agent.getId(), availability);
        return ResponseEntity.ok("Availability updated to: " + availability);
    }

    // ✅ Fetch agent-specific appointments
    @GetMapping("/appointments")
    public ResponseEntity<?> getAgentAppointments(Authentication auth) {
        String username = auth.getName();
        Agent agent = agentService.getByUsername(username);
        if (agent == null) {
            return ResponseEntity.badRequest().body("Agent not found!");
        }
        return ResponseEntity.ok(agentService.getAgentAppointmentsAsMap(agent.getId()));
    }

    // ✅ Update appointment status
    // ✅ Update appointment status
    @PutMapping("/appointments/{appointmentId}/status")
    public ResponseEntity<?> updateAppointmentStatus(
            @PathVariable Long appointmentId,
            @RequestParam("status") AppointmentStatus status,
            Authentication authentication
    ) {
        String username = authentication.getName();
        Agent agent = agentService.getByUsername(username);
        if (agent == null)
            return ResponseEntity.badRequest().body("Agent not found!");

        boolean updated = agentService.updateAppointmentStatusByAgent(agent.getId(), appointmentId, status);

        if (updated) {
            return ResponseEntity.ok("Status updated successfully!");
        } else {
            return ResponseEntity.badRequest()
                    .body("Failed to update status — appointment may be expired or you are not authorized.");
        }
    }


    // ✅ Show all active user policies (for now)
    @GetMapping("/policies")
    public ResponseEntity<?> getUserPolicies(Authentication auth) {
        String username = auth.getName();
        Agent agent = agentService.getByUsername(username);
        if (agent == null)
            return ResponseEntity.badRequest().body("Agent not found");

        // Fetch only policies linked to this agent
        List<UserPolicy> policies = userPolicyRepository.findByAgentId(agent.getId());

        // Map nicely with user + policy details
        List<Map<String, Object>> result = policies.stream().map(up -> {
            Map<String, Object> map = new HashMap<>();
            map.put("id", up.getId());
            map.put("status", up.getStatus());
            map.put("purchaseDate", up.getPurchaseDate());
            map.put("policyName", up.getPolicy().getPolicyName());
            map.put("premiumAmount", up.getPolicy().getPremiumAmount());
            map.put("coverageAmount", up.getPolicy().getCoverageAmount());
            map.put("username", up.getUser() != null ? up.getUser().getUsername() : "N/A");
            return map;
        }).toList();

        return ResponseEntity.ok(result);
    }


    @PutMapping("/policies/{userPolicyId}/approve")
    public ResponseEntity<?> approveUserPolicy(
            @PathVariable Long userPolicyId,
            @RequestParam("status") String status,
            Authentication auth
    ) {
        String username = auth.getName();
        Agent agent = agentService.getByUsername(username);
        if (agent == null)
            return ResponseEntity.badRequest().body("Agent not found");

        PolicyStatus policyStatus;
        try {
            policyStatus = PolicyStatus.valueOf(status.toUpperCase());
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body("Invalid status value! Use: ACTIVE or CANCELLED");
        }

        boolean updated = agentService.updateUserPolicyStatus(agent.getId(), userPolicyId, policyStatus);
        if (updated)
            return ResponseEntity.ok("Policy " + policyStatus + " successfully!");
        else
            return ResponseEntity.badRequest().body("Invalid policy or unauthorized agent");
    }



}
