package com.atharv.Online_Corporate_InsuranceAI.service;

import com.atharv.Online_Corporate_InsuranceAI.entity.Agent;
import com.atharv.Online_Corporate_InsuranceAI.entity.Appointment;
import com.atharv.Online_Corporate_InsuranceAI.entity.AppointmentStatus;
import com.atharv.Online_Corporate_InsuranceAI.entity.User;
import com.atharv.Online_Corporate_InsuranceAI.repository.AgentRepository;
import com.atharv.Online_Corporate_InsuranceAI.repository.AppointmentRepository;
import com.atharv.Online_Corporate_InsuranceAI.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional
public class AppointmentServiceImpl implements AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;
    private final AgentRepository agentRepository;
    private final EmailNotificationService emailNotificationService;

    public AppointmentServiceImpl(AppointmentRepository appointmentRepository,
                                  UserRepository userRepository,
                                  AgentRepository agentRepository,
                                  EmailNotificationService emailNotificationService) {
        this.appointmentRepository = appointmentRepository;
        this.userRepository = userRepository;
        this.agentRepository = agentRepository;
        this.emailNotificationService = emailNotificationService;
    }

    // -------------------------------------------------------
    // 1) User books appointment (via UI)
    // -------------------------------------------------------
    @Override
    public Appointment scheduleAppointment(String username,
                                           Long agentId,
                                           LocalDate date,
                                           String timeSlot,
                                           String reason) {

        // 1. find customer
        User customer = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));

        // 2. find agent
        Agent agent = agentRepository.findById(agentId)
                .orElseThrow(() -> new RuntimeException("Agent not found: " + agentId));

        // 3. conflict check (same as TysonService style)
        List<Appointment> allAppointments = appointmentRepository.findAll();
        boolean conflict = allAppointments.stream()
                .filter(a -> a.getAgentId() != null && Objects.equals(a.getAgentId(), agent.getId()))
                .filter(a -> date.equals(a.getAppointmentDate()))
                .filter(a -> timeSlot.equals(a.getTimeSlot()))
                .anyMatch(a -> {
                    if (a.getStatus() == null) return false;
                    String s = a.getStatus().name();
                    return "SCHEDULED".equalsIgnoreCase(s)
                            || "PENDING".equalsIgnoreCase(s)
                            || "CONFIRMED".equalsIgnoreCase(s);
                });

        if (conflict) {
            throw new RuntimeException("Time slot already booked for this agent.");
        }

        // 4. create appointment with PENDING status
        Appointment appointment = new Appointment();
        appointment.setAgentId(agent.getId());
        appointment.setCustomerId(customer.getId());
        appointment.setAppointmentDate(date);
        appointment.setTimeSlot(timeSlot);
        appointment.setReason(reason);
        appointment.setStatus(AppointmentStatus.PENDING);  // IMPORTANT

        Appointment saved = appointmentRepository.save(appointment);

        // 5. async email to user (pending)
        emailNotificationService.sendAppointmentPendingEmail(customer, saved);

        return saved;
    }

    // -------------------------------------------------------
    // 2) Customer appointments
    // -------------------------------------------------------
    @Override
    public List<Map<String, Object>> getCustomerAppointments(String username) {
        User customer = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));

        List<Appointment> all = appointmentRepository.findAll();

        List<Appointment> filtered = all.stream()
                .filter(a -> a.getCustomerId() != null
                        && Objects.equals(a.getCustomerId(), customer.getId()))
                .collect(Collectors.toList());

        List<Map<String, Object>> result = new ArrayList<>();
        for (Appointment a : filtered) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", a.getId());
            map.put("date", a.getAppointmentDate());
            map.put("timeSlot", a.getTimeSlot());
            map.put("reason", a.getReason());
            map.put("status", a.getStatus() != null ? a.getStatus().name() : null);
            map.put("agent", agentRepository.findById(a.getAgentId()).orElse(null));
            result.add(map);
        }
        return result;
    }

    // -------------------------------------------------------
    // 3) Agent appointments
    // -------------------------------------------------------
    @Override
    public List<Appointment> getAgentAppointments(Long agentId) {
        List<Appointment> all = appointmentRepository.findAll();
        return all.stream()
                .filter(a -> a.getAgentId() != null && Objects.equals(a.getAgentId(), agentId))
                .collect(Collectors.toList());
    }

    // -------------------------------------------------------
    // 4) Cancel appointment (user or admin)
    // -------------------------------------------------------
    @Override
    public void cancelAppointment(Long appointmentId) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found: " + appointmentId));

        if (appointment.getStatus() == AppointmentStatus.CANCELLED) {
            return; // already cancelled
        }

        appointment.setStatus(AppointmentStatus.CANCELLED);
        Appointment saved = appointmentRepository.save(appointment);

        // find user for email
        if (appointment.getCustomerId() != null) {
            userRepository.findById(appointment.getCustomerId())
                    .ifPresent(user -> emailNotificationService
                            .sendAppointmentCancelledEmail(user, saved));
        }

        // Notify agent about cancellation
        if (appointment.getAgentId() != null) {
            agentRepository.findById(appointment.getAgentId())
                    .ifPresent(agent -> emailNotificationService
                            .sendAppointmentCancelledEmailToAgent(agent, saved));
        }
    }

    // -------------------------------------------------------
    // 5) Admin updates status (APPROVE / REJECT / etc.)
    // -------------------------------------------------------
    @Override
    public void updateStatus(Long id, AppointmentStatus status) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found: " + id));

        appointment.setStatus(status);
        Appointment saved = appointmentRepository.save(appointment);

        // Notify customer about status change
        if (appointment.getCustomerId() != null) {
            userRepository.findById(appointment.getCustomerId())
                    .ifPresent(user -> emailNotificationService
                            .sendAppointmentStatusUpdateEmail(user, saved));
        }

        // Notify agent about status change
        if (appointment.getAgentId() != null) {
            agentRepository.findById(appointment.getAgentId())
                    .ifPresent(agent -> emailNotificationService
                            .sendAppointmentStatusUpdateEmailToAgent(agent, saved));
        }
    }

    // -------------------------------------------------------
    // 6) All appointments (for admin dashboard)
    // -------------------------------------------------------
    @Override
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }
}
