package com.atharv.Online_Corporate_InsuranceAI.service;

import com.atharv.Online_Corporate_InsuranceAI.entity.Agent;
import com.atharv.Online_Corporate_InsuranceAI.entity.AppointmentStatus;
import com.atharv.Online_Corporate_InsuranceAI.entity.PolicyStatus;

import java.util.List;
import java.util.Map;

public interface AgentService {
    Agent addAgent(Agent agent);
    Agent updateAvailability(Long id, String availability);
    List<Agent> getAllAgents();
    void deleteAgent(Long id);
    Agent getByUsername(String username);

    List<Map<String, Object>> getAgentAppointmentsAsMap(Long agentId);

    // ✅ For appointments
    boolean updateAppointmentStatusByAgent(Long agentId, Long appointmentId, AppointmentStatus status);

    // ✅ For user policies (when agent confirms)
    boolean updateUserPolicyStatus(Long agentId, Long userPolicyId, PolicyStatus status);
}
