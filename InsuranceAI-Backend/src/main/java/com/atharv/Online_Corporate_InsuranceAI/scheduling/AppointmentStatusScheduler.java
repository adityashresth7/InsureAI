package com.atharv.Online_Corporate_InsuranceAI.scheduling;

import com.atharv.Online_Corporate_InsuranceAI.entity.Appointment;
import com.atharv.Online_Corporate_InsuranceAI.entity.AppointmentStatus;
import com.atharv.Online_Corporate_InsuranceAI.entity.User;
import com.atharv.Online_Corporate_InsuranceAI.repository.AppointmentRepository;
import com.atharv.Online_Corporate_InsuranceAI.repository.UserRepository;
import com.atharv.Online_Corporate_InsuranceAI.service.EmailNotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
public class AppointmentStatusScheduler {

    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;
    private final EmailNotificationService emailNotificationService;

    // Runs every day at 00:05 to mark past appointments as EXPIRED
    @Scheduled(cron = "0 5 0 * * ?")
    public void expireOldAppointments() {
        LocalDate today = LocalDate.now();

        // find appointments before today that are not already EXPIRED
        List<Appointment> candidates =
                appointmentRepository.findByAppointmentDateBeforeAndStatusNot(today, AppointmentStatus.EXPIRED);

        if (candidates.isEmpty()) {
            return;
        }

        List<Appointment> toUpdate = new ArrayList<>();

        for (Appointment a : candidates) {
            AppointmentStatus status = a.getStatus();
            if (status == null) continue;

            // CANCELLED / COMPLETED appointments should NOT be changed
            if (status == AppointmentStatus.CANCELLED || status == AppointmentStatus.COMPLETED) {
                continue;
            }

            // Active types (PENDING / CONFIRMED) → mark EXPIRED
            if (status == AppointmentStatus.PENDING
                    || status == AppointmentStatus.CONFIRMED) {

                a.setStatus(AppointmentStatus.EXPIRED);
                toUpdate.add(a);

                // Notify the customer
                if (a.getCustomerId() != null) {
                    userRepository.findById(a.getCustomerId())
                            .ifPresent(user -> emailNotificationService
                                    .sendAppointmentStatusUpdateEmail(user, a));
                }
            }
        }

        if (!toUpdate.isEmpty()) {
            appointmentRepository.saveAll(toUpdate);
        }
    }
}
