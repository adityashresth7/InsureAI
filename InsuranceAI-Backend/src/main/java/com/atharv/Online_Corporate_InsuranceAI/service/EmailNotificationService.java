package com.atharv.Online_Corporate_InsuranceAI.service;

import com.atharv.Online_Corporate_InsuranceAI.entity.Appointment;
import com.atharv.Online_Corporate_InsuranceAI.entity.AppointmentStatus;
import com.atharv.Online_Corporate_InsuranceAI.entity.User;
import com.atharv.Online_Corporate_InsuranceAI.entity.Agent;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class EmailNotificationService {

    private final JavaMailSender mailSender;

    public EmailNotificationService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    // ------------------------------------------------------------
    // 1) USER CREATES APPOINTMENT -> PENDING
    // ------------------------------------------------------------
    @Async
    public void sendAppointmentPendingEmail(User user, Appointment appointment) {

        if (user.getEmail() == null || user.getEmail().isBlank()) {
            System.out.println("[EmailNotificationService] User has no email. Skipping.");
            return;
        }

        String to = user.getEmail();
        String subject = "Your appointment request is pending approval";
        String text =
                "Hello " + user.getUsername() + ",\n\n" +
                "We have received your appointment request.\n\n" +
                "Appointment Details:\n" +
                " - Date: " + appointment.getAppointmentDate() + "\n" +
                " - Time: " + appointment.getTimeSlot() + "\n" +
                " - Reason: " + appointment.getReason() + "\n\n" +
                "Current Status: PENDING (waiting for admin approval)\n\n" +
                "Thank you,\nInsureAI Team";

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject(subject);
            message.setText(text);
            mailSender.send(message);

            System.out.println("[EmailNotificationService] Pending appointment email sent to " + to);

        } catch (Exception e) {
            System.err.println("[EmailNotificationService] Error sending pending email: " + e.getMessage());
        }
    }

    // ------------------------------------------------------------
    // 2) APPOINTMENT CANCELLED (user or admin)
    // ------------------------------------------------------------
    @Async
    public void sendAppointmentCancelledEmail(User user, Appointment appointment) {

        if (user.getEmail() == null || user.getEmail().isBlank()) {
            System.out.println("[EmailNotificationService] User has no email. Skipping.");
            return;
        }

        String to = user.getEmail();
        String subject = "Your appointment has been cancelled";
        String text =
                "Hello " + user.getUsername() + ",\n\n" +
                "Your appointment has been cancelled.\n\n" +
                "Appointment Details:\n" +
                " - Date: " + appointment.getAppointmentDate() + "\n" +
                " - Time: " + appointment.getTimeSlot() + "\n" +
                " - Reason: " + appointment.getReason() + "\n\n" +
                "If you did not perform this action, please contact support.\n\n" +
                "Regards,\nInsureAI Team";

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject(subject);
            message.setText(text);
            mailSender.send(message);

            System.out.println("[EmailNotificationService] Cancel email sent to " + to);

        } catch (Exception e) {
            System.err.println("[EmailNotificationService] Error sending cancel email: " + e.getMessage());
        }
    }

    @Async
    public void sendAppointmentCancelledEmailToAgent(Agent agent, Appointment appointment) {

        if (agent.getEmail() == null || agent.getEmail().isBlank()) {
            System.out.println("[EmailNotificationService] Agent has no email. Skipping.");
            return;
        }

        String to = agent.getEmail();
        String subject = "An appointment has been cancelled";
        String text =
                "Hello " + agent.getName() + ",\n\n" +
                "An appointment scheduled with you has been cancelled.\n\n" +
                "Appointment Details:\n" +
                " - Date: " + appointment.getAppointmentDate() + "\n" +
                " - Time: " + appointment.getTimeSlot() + "\n" +
                " - Reason: " + appointment.getReason() + "\n\n" +
                "No action is required from your side.\n\n" +
                "Regards,\nInsureAI Team";

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject(subject);
            message.setText(text);
            mailSender.send(message);

            System.out.println("[EmailNotificationService] Agent cancellation email sent to " + to);

        } catch (Exception e) {
            System.err.println("[EmailNotificationService] Error sending agent cancellation email: " + e.getMessage());
        }
    }

    // ------------------------------------------------------------
    // 3) ADMIN CHANGES STATUS (PENDING -> CONFIRMED / CANCELLED / COMPLETED...)
    // ------------------------------------------------------------
    @Async
    public void sendAppointmentStatusUpdateEmail(User user, Appointment appointment) {

        if (user.getEmail() == null || user.getEmail().isBlank()) {
            System.out.println("[EmailNotificationService] User has no email. Skipping.");
            return;
        }

        AppointmentStatus status = appointment.getStatus();
        String to = user.getEmail();

        String subject;
        String statusLine;

        if (status == AppointmentStatus.CONFIRMED) {
            subject = "Your appointment has been confirmed";
            statusLine = "Good news! Your appointment has been CONFIRMED.";
        } else if (status == AppointmentStatus.CANCELLED) {
            subject = "Your appointment has been cancelled";
            statusLine = "Your appointment has been CANCELLED.";
        } else if (status == AppointmentStatus.COMPLETED) {
            subject = "Your appointment is completed";
            statusLine = "Your appointment has been marked as COMPLETED.";
        } else if (status == AppointmentStatus.EXPIRED) {
            subject = "Your appointment has expired";
            statusLine = "Your appointment time has EXPIRED.";
        } else if (status == AppointmentStatus.PENDING) {
            subject = "Your appointment is pending approval";
            statusLine = "Your appointment is currently PENDING admin approval.";
        } else {
            subject = "Appointment status updated";
            statusLine = "Your appointment status is now: " + status;
        }

        String text =
                "Hello " + user.getUsername() + ",\n\n" +
                statusLine + "\n\n" +
                "Appointment Details:\n" +
                " - Date: " + appointment.getAppointmentDate() + "\n" +
                " - Time: " + appointment.getTimeSlot() + "\n" +
                " - Reason: " + appointment.getReason() + "\n" +
                " - Current Status: " + status + "\n\n" +
                "Thank you,\nInsureAI Team";

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject(subject);
            message.setText(text);
            mailSender.send(message);

            System.out.println("[EmailNotificationService] Status update email (" + status + ") sent to " + to);

        } catch (Exception e) {
            System.err.println("[EmailNotificationService] Error sending status update email: " + e.getMessage());
        }
    }

    @Async
    public void sendAppointmentStatusUpdateEmailToAgent(Agent agent, Appointment appointment) {

        if (agent.getEmail() == null || agent.getEmail().isBlank()) {
            System.out.println("[EmailNotificationService] Agent has no email. Skipping.");
            return;
        }

        AppointmentStatus status = appointment.getStatus();
        String to = agent.getEmail();

        String subject;
        String statusLine;

        if (status == AppointmentStatus.CONFIRMED) {
            subject = "An appointment has been confirmed";
            statusLine = "An appointment with you has been CONFIRMED.";
        } else if (status == AppointmentStatus.CANCELLED) {
            subject = "An appointment has been cancelled";
            statusLine = "An appointment with you has been CANCELLED by an admin.";
        } else {
            // Do not notify agent for other statuses like COMPLETED, EXPIRED, PENDING
            return;
        }

        String text =
                "Hello " + agent.getName() + ",\n\n" +
                statusLine + "\n\n" +
                "Appointment Details:\n" +
                " - Date: " + appointment.getAppointmentDate() + "\n" +
                " - Time: " + appointment.getTimeSlot() + "\n" +
                " - Reason: " + appointment.getReason() + "\n" +
                " - Current Status: " + status + "\n\n" +
                "This is for your information.\n\n" +
                "Thank you,\nInsureAI Team";

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject(subject);
            message.setText(text);
            mailSender.send(message);

            System.out.println("[EmailNotificationService] Agent status update email (" + status + ") sent to " + to);

        } catch (Exception e) {
            System.err.println("[EmailNotificationService] Error sending agent status update email: " + e.getMessage());
        }
    }
}
