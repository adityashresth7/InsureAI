package com.atharv.Online_Corporate_InsuranceAI.Dto;

import java.time.LocalDate;

public class TysonAppointmentDto {

    private Long id;
    private LocalDate appointmentDate;
    private String timeSlot;
    private String agentName;
    private String reason;
    private String status;

    public Long getId() {
        return id;
    }

    public LocalDate getAppointmentDate() {
        return appointmentDate;
    }

    public String getTimeSlot() {
        return timeSlot;
    }

    public String getAgentName() {
        return agentName;
    }

    public String getReason() {
        return reason;
    }

    public String getStatus() {
        return status;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setAppointmentDate(LocalDate appointmentDate) {
        this.appointmentDate = appointmentDate;
    }

    public void setTimeSlot(String timeSlot) {
        this.timeSlot = timeSlot;
    }

    public void setAgentName(String agentName) {
        this.agentName = agentName;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
