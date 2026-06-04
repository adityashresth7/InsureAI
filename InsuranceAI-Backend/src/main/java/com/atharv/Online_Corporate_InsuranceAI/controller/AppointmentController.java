package com.atharv.Online_Corporate_InsuranceAI.controller;

import com.atharv.Online_Corporate_InsuranceAI.entity.Appointment;
import com.atharv.Online_Corporate_InsuranceAI.entity.AppointmentStatus;
import com.atharv.Online_Corporate_InsuranceAI.service.AppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/appointments")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class AppointmentController {

    private final AppointmentService appointmentService;

    @PostMapping("/book")
    public ResponseEntity<?> bookAppointment(
            @RequestBody Map<String, Object> requestData,
            Authentication authentication
    ) {
        String username = authentication.getName();
        try {
            Long agentId = Long.parseLong(requestData.get("agentId").toString());
            String date = requestData.get("date").toString();
            String timeSlot = requestData.get("timeSlot").toString();
            String reason = requestData.get("reason").toString();

            Appointment appointment = appointmentService.scheduleAppointment(
                    username,
                    agentId,
                    LocalDate.parse(date),
                    timeSlot,
                    reason
            );

            return ResponseEntity.ok(appointment);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Invalid request data: " + e.getMessage());
        }
    }

    @GetMapping("/my")
    public ResponseEntity<?> getCustomerAppointments(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(appointmentService.getCustomerAppointments(userDetails.getUsername()));
    }

    @GetMapping("/agent/{agentId}")
    public ResponseEntity<List<Appointment>> getAgentAppointments(@PathVariable Long agentId) {
        return ResponseEntity.ok(appointmentService.getAgentAppointments(agentId));
    }

    @PutMapping("/cancel/{id}")
    public ResponseEntity<String> cancelAppointment(@PathVariable Long id) {
        appointmentService.cancelAppointment(id);
        return ResponseEntity.ok("Appointment cancelled successfully");
    }

    @GetMapping("/all")
    public ResponseEntity<List<Appointment>> getAllAppointments() {
        return ResponseEntity.ok(appointmentService.getAllAppointments());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<String> updateStatus(
            @PathVariable Long id,
            @RequestParam AppointmentStatus status
    ) {
        appointmentService.updateStatus(id, status);
        return ResponseEntity.ok("Appointment status updated to " + status);
    }
}
