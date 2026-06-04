package com.atharv.Online_Corporate_InsuranceAI.service.impl;

import com.atharv.Online_Corporate_InsuranceAI.entity.*;
import com.atharv.Online_Corporate_InsuranceAI.repository.AgentRepository;
import com.atharv.Online_Corporate_InsuranceAI.repository.AppointmentRepository;
import com.atharv.Online_Corporate_InsuranceAI.repository.UserPolicyRepository;
import com.atharv.Online_Corporate_InsuranceAI.repository.UserRepository;
import com.atharv.Online_Corporate_InsuranceAI.service.AgentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;

@Service
@RequiredArgsConstructor
public class AgentServiceImpl implements AgentService {

    private final AgentRepository agentRepository;
    private final AppointmentRepository appointmentRepository;
    private final UserPolicyRepository userPolicyRepository;
    private final UserRepository userRepository;

    @Override
    public Agent addAgent(Agent agent) {
        return agentRepository.save(agent);
    }

    @Override
    public Agent updateAvailability(Long id, String availability) {
        Agent agent = agentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Agent not found"));
        agent.setAvailability(availability);
        return agentRepository.save(agent);
    }

    @Override
    public List<Agent> getAllAgents() {
        return agentRepository.findAll();
    }

    @Override
    public void deleteAgent(Long id) {
        agentRepository.deleteById(id);
    }

    @Override
    public Agent getByUsername(String username) {
        return agentRepository.findByUsername(username).orElse(null);
    }

    @Override
    public List<Map<String, Object>> getAgentAppointmentsAsMap(Long agentId) {
        List<Appointment> appointments = appointmentRepository.findByAgentId(agentId);

        LocalDate today = LocalDate.now();
        boolean changed = false;

        for (Appointment a : appointments) {
            if (a.getAppointmentDate() != null && a.getAppointmentDate().isBefore(today)) {
                if (a.getStatus() != AppointmentStatus.EXPIRED &&
                        a.getStatus() != AppointmentStatus.CANCELLED &&
                        a.getStatus() != AppointmentStatus.COMPLETED) {
                    a.setStatus(AppointmentStatus.EXPIRED);
                    changed = true;
                }
            }
        }

        if (changed) appointmentRepository.saveAll(appointments);

        List<Map<String, Object>> result = new ArrayList<>();
        for (Appointment a : appointments) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", a.getId());
            map.put("appointmentDate", a.getAppointmentDate());
            map.put("timeSlot", a.getTimeSlot());
            map.put("reason", a.getReason());
            map.put("status", a.getStatus());
            map.put("customer", userRepository.findById(a.getCustomerId()).orElse(null));
            map.put("agent", agentRepository.findById(a.getAgentId()).orElse(null));
            result.add(map);
        }
        return result;
    }

    /**
     * ✅ Update appointment status by agent (with expiration logic)
     */
    @Override
    public boolean updateAppointmentStatusByAgent(Long agentId, Long appointmentId, AppointmentStatus status) {
        Appointment appointment = appointmentRepository.findById(appointmentId).orElse(null);
        if (appointment == null || !Objects.equals(appointment.getAgentId(), agentId)) {
            return false; // unauthorized or invalid appointment
        }

        LocalDate today = LocalDate.now();
        if (appointment.getAppointmentDate() != null && appointment.getAppointmentDate().isBefore(today)) {
            appointment.setStatus(AppointmentStatus.EXPIRED);
            appointmentRepository.save(appointment);
            return false;
        }

        appointment.setStatus(status);
        appointmentRepository.save(appointment);

        // ✅ When agent confirms appointment, activate related policies
        if (status == AppointmentStatus.CONFIRMED) {
            // find the actual user (customer) entity
            User customer = userRepository.findById(appointment.getCustomerId())
                    .orElse(null);

            if (customer != null) {
                List<UserPolicy> policies = userPolicyRepository.findByUser(customer);
                for (UserPolicy p : policies) {
                    p.setStatus(PolicyStatus.ACTIVE);
                    userPolicyRepository.save(p);
                }
            }
        }

        return true;
    }


    /**
     * ✅ Approve or reject user policy by agent
     */
    @Override
    public boolean updateUserPolicyStatus(Long agentId, Long userPolicyId, PolicyStatus status) {
        UserPolicy policy = userPolicyRepository.findById(userPolicyId).orElse(null);
        if (policy == null) return false;

        // Ensure only the correct agent can approve/reject
        if (policy.getAgent() == null || !Objects.equals(policy.getAgent().getId(), agentId)) {
            return false;
        }

        policy.setStatus(status);
        userPolicyRepository.save(policy);
        return true;
    }

}
