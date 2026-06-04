package com.atharv.Online_Corporate_InsuranceAI.service;

import com.atharv.Online_Corporate_InsuranceAI.entity.Appointment;
import com.atharv.Online_Corporate_InsuranceAI.entity.AppointmentStatus;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

public interface AppointmentService {

    /**
     * Customer books an appointment with an agent.
     * 
     * NOTE: In implementation, the status should be set to PENDING
     * (admin will later APPROVE/REJECT by changing status).
     */
    Appointment scheduleAppointment(String username,
                                    Long agentId,
                                    LocalDate date,
                                    String timeSlot,
                                    String reason);

    /**
     * Get all appointments for the logged-in customer (by username).
     * Returns a list of maps with appointment + agent info for UI.
     */
    List<Map<String, Object>> getCustomerAppointments(String username);

    /**
     * Get all appointments for a specific agent (by agentId).
     */
    List<Appointment> getAgentAppointments(Long agentId);

    /**
     * Cancel an appointment (user or admin side).
     * Implementation should set status = CANCELLED
     * and trigger cancellation email.
     */
    void cancelAppointment(Long appointmentId);

    /**
     * Admin updates appointment status
     * (e.g. PENDING -> CONFIRMED / CANCELLED / COMPLETED).
     * Implementation should send appropriate email notifications.
     */
    void updateStatus(Long id, AppointmentStatus status);

    /**
     * Get all appointments (admin dashboard use).
     */
    List<Appointment> getAllAppointments();
}
