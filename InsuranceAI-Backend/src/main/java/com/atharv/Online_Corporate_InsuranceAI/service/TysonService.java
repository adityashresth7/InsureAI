package com.atharv.Online_Corporate_InsuranceAI.service;

import com.atharv.Online_Corporate_InsuranceAI.Dto.*;
import com.atharv.Online_Corporate_InsuranceAI.entity.Agent;
import com.atharv.Online_Corporate_InsuranceAI.entity.Appointment;
import com.atharv.Online_Corporate_InsuranceAI.entity.AppointmentStatus;
import com.atharv.Online_Corporate_InsuranceAI.entity.User;
import com.atharv.Online_Corporate_InsuranceAI.entity.UserPolicy;
import com.atharv.Online_Corporate_InsuranceAI.repository.AgentRepository;
import com.atharv.Online_Corporate_InsuranceAI.repository.AppointmentRepository;
import com.atharv.Online_Corporate_InsuranceAI.repository.UserPolicyRepository;
import com.atharv.Online_Corporate_InsuranceAI.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;
import java.time.OffsetDateTime;

@Service
@Transactional
public class TysonService {

    private final UserRepository userRepository;
    private final AgentRepository agentRepository;
    private final UserPolicyRepository userPolicyRepository;
    private final AppointmentRepository appointmentRepository;
    private final EmailNotificationService emailNotificationService;

    public TysonService(UserRepository userRepository,
                        AgentRepository agentRepository,
                        UserPolicyRepository userPolicyRepository,
                        AppointmentRepository appointmentRepository,
                        EmailNotificationService emailNotificationService) {
        this.userRepository = userRepository;
        this.agentRepository = agentRepository;
        this.userPolicyRepository = userPolicyRepository;
        this.appointmentRepository = appointmentRepository;
        this.emailNotificationService = emailNotificationService;
    }

    public TysonResponse<?> handleVoiceQuery(Long userId, TysonGeminiResult geminiResult) {

        TysonIntent intent = geminiResult.getIntent();
        Map<String, Object> params = geminiResult.getParameters();
        String transcript = geminiResult.getTranscript();

        if (intent == null) {
            intent = TysonIntent.UNKNOWN;
        }

        switch (intent) {
            case SHOW_AVAILABLE_AGENTS:
                return handleShowAvailableAgents(params);

            case SHOW_POLICY_DETAILS:
                return handleShowPolicyDetails(userId, params);

            case UPDATE_CUSTOMER_INFO:
                return handleUpdateCustomerInfo(userId, params);

            case BOOK_APPOINTMENT:
                return handleBookAppointment(userId, params);

            case VIEW_APPOINTMENTS:
                return handleViewAppointments(userId, params);

            case CANCEL_APPOINTMENT:
                return handleCancelAppointment(userId, params);

            case FAQ:
                return handleFaq(params);

            case UNKNOWN:
            default:
                return handleUnknown(transcript);
        }
    }

    // ------------------------------------------------------------------------
    // 1) SHOW_AVAILABLE_AGENTS  -> agents table (filter in Java)
    // ------------------------------------------------------------------------

    private TysonResponse<List<TysonAgentDto>> handleShowAvailableAgents(Map<String, Object> params) {

        String specialization = params != null ? (String) params.get("specialization") : null;
        String location = params != null ? (String) params.get("location") : null;

        List<Agent> allAgents = agentRepository.findAll();

        List<Agent> filtered = allAgents.stream()
                .filter(a -> a.getAvailability() != null
                        && a.getAvailability().equalsIgnoreCase("AVAILABLE"))
                .filter(a -> specialization == null
                        || (a.getSpecialization() != null
                        && a.getSpecialization().equalsIgnoreCase(specialization)))
                .filter(a -> location == null
                        || (a.getLocation() != null
                        && a.getLocation().equalsIgnoreCase(location)))
                .collect(Collectors.toList());

        TysonResponse<List<TysonAgentDto>> response = new TysonResponse<>();
        response.setIntent(TysonIntent.SHOW_AVAILABLE_AGENTS);
        response.setUiType(TysonUIType.AGENT_LIST);

        if (filtered.isEmpty()) {
            response.setText("No agents matching your criteria were found.");
            response.setData(Collections.emptyList());
            return response;
        }

        List<TysonAgentDto> dtoList = filtered.stream()
                .map(this::toAgentDto)
                .collect(Collectors.toList());

        response.setText("Here are the available agents.");
        response.setData(dtoList);
        return response;
    }

    private TysonAgentDto toAgentDto(Agent a) {
        TysonAgentDto dto = new TysonAgentDto();
        dto.setId(a.getId());
        dto.setName(a.getName());
        dto.setSpecialization(a.getSpecialization());
        dto.setAvailability(a.getAvailability());
        dto.setLocation(a.getLocation());
        dto.setUsername(a.getUsername());
        dto.setEmail(a.getEmail());
        return dto;
    }

    // ------------------------------------------------------------------------
    // 2) SHOW_POLICY_DETAILS -> user_policy + policy for this userId
    // ------------------------------------------------------------------------

    private TysonResponse<TysonPolicyDetailsDto> handleShowPolicyDetails(Long userId, Map<String, Object> params) {

        boolean onlyActive = true;
        String policyType = null;

        if (params != null) {
            Object onlyActiveObj = params.get("onlyActive");
            if (onlyActiveObj instanceof Boolean) {
                onlyActive = (Boolean) onlyActiveObj;
            }
            policyType = (String) params.get("policyType");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<UserPolicy> allUserPolicies = userPolicyRepository.findAll();

        // filter by user
        List<UserPolicy> userPolicies = allUserPolicies.stream()
                .filter(up -> up.getUser() != null && Objects.equals(up.getUser().getId(), user.getId()))
                .collect(Collectors.toList());

        if (onlyActive) {
            userPolicies = userPolicies.stream()
                    .filter(up -> up.getStatus() != null
                            && "ACTIVE".equalsIgnoreCase(up.getStatus().toString()))
                    .collect(Collectors.toList());
        }

        if (policyType != null) {
            String pt = policyType;
            userPolicies = userPolicies.stream()
                    .filter(up -> up.getPolicy() != null
                            && up.getPolicy().getPolicyType() != null
                            && pt.equalsIgnoreCase(up.getPolicy().getPolicyType()))
                    .collect(Collectors.toList());
        }

        TysonResponse<TysonPolicyDetailsDto> response = new TysonResponse<>();
        response.setIntent(TysonIntent.SHOW_POLICY_DETAILS);
        response.setUiType(TysonUIType.POLICY_DETAILS_CARD);

        if (userPolicies.isEmpty()) {
            response.setText("No policies found for your account.");
            response.setData(null);
            return response;
        }

        UserPolicy up = userPolicies.get(0);

        TysonPolicyDetailsDto dto = new TysonPolicyDetailsDto();
        dto.setUserPolicyId(up.getId());
        dto.setPlanName(up.getPolicy().getPolicyName());
        dto.setStatus(up.getStatus() != null ? up.getStatus().toString() : null);

        if (up.getPolicy().getPremiumAmount() != null) {
            dto.setPremium(BigDecimal.valueOf(up.getPolicy().getPremiumAmount()));
        }

        if (up.getPolicy().getCoverageAmount() != null) {
            dto.setCoverageAmount(BigDecimal.valueOf(up.getPolicy().getCoverageAmount()));
        }

        dto.setCoverageSummary(up.getPolicy().getDescription());
        dto.setBenefits(Collections.emptyList());

        response.setText("Here are your policy details.");
        response.setData(dto);
        return response;
    }

    // ------------------------------------------------------------------------
    // 3) UPDATE_CUSTOMER_INFO -> users table
    // ------------------------------------------------------------------------

    private TysonResponse<?> handleUpdateCustomerInfo(Long userId, Map<String, Object> params) {

        TysonResponse<Object> response = new TysonResponse<>();
        response.setIntent(TysonIntent.UPDATE_CUSTOMER_INFO);
        response.setUiType(TysonUIType.UPDATE_CONFIRMATION_CARD);

        if (params == null) {
            response.setText("I need both the field and the new value to update your information.");
            return response;
        }

        String field = (String) params.get("field");
        String value = (String) params.get("value");

        if (field == null || value == null) {
            response.setText("I need both the field and the new value to update your information.");
            return response;
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        switch (field) {
            case "address":
                user.setAddress(value);
                break;
            case "phone":
                user.setPhone(value);
                break;
            case "email":
                user.setEmail(value);
                break;
            default:
                response.setText("I can only update your address, phone, or email.");
                return response;
        }

        userRepository.save(user);

        response.setText("Your " + field + " has been updated successfully.");
        response.setData(user);
        return response;
    }

    // ------------------------------------------------------------------------
    // 4) BOOK_APPOINTMENT -> appointments table (uses agentId/customerId)
    // ------------------------------------------------------------------------

    private TysonResponse<?> handleBookAppointment(Long userId, Map<String, Object> params) {

    TysonResponse<Object> response = new TysonResponse<>();
    response.setIntent(TysonIntent.BOOK_APPOINTMENT);
    response.setUiType(TysonUIType.APPOINTMENT_SUCCESS_CARD);

    if (params == null) {
        response.setText("I need a date and time to book your appointment.");
        response.setData(null);
        return response;
    }

    Object dtObj = params.get("preferredDateTime");
    String preferredDateTime = dtObj != null ? dtObj.toString() : null;
    String purpose = (String) params.getOrDefault("purpose", "Policy discussion");
    String agentName = (String) params.get("agentName");
    String specialization = (String) params.get("specialization");

    if (preferredDateTime == null || preferredDateTime.trim().isEmpty()) {
        response.setText("I need a date and time to book your appointment.");
        response.setData(null);
        return response;
    }

    LocalDateTime ldt;
    try {
        // 1) Try standard LocalDateTime: 2025-12-11T15:30:00
        ldt = LocalDateTime.parse(preferredDateTime);
    } catch (Exception e1) {
        try {
            // 2) Try with timezone/offset: 2025-12-11T00:00:00Z
            OffsetDateTime odt = OffsetDateTime.parse(preferredDateTime);
            ldt = odt.toLocalDateTime();
        } catch (Exception e2) {
            try {
                // 3) Try date-only: 2025-12-11  -> default time 10:00
                LocalDate dateOnly = LocalDate.parse(preferredDateTime);
                ldt = dateOnly.atTime(10, 0);
            } catch (Exception e3) {
                response.setText("I couldn't understand the appointment time. Please try saying it again.");
                response.setData(null);
                return response;
            }
        }
    }

    LocalDate date = ldt.toLocalDate();
    String timeSlot = String.format("%02d:%02d", ldt.getHour(), ldt.getMinute());

    User customer = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));

    Agent agent = chooseAgent(agentName, specialization);

    if (agent == null) {
        response.setText("No available agent was found to book this appointment.");
        response.setData(null);
        return response;
    }

    // conflict check using agentId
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
        response.setText("That time slot is already booked. Please choose another time.");
        response.setData(null);
        return response;
    }

    // create appointment using IDs
    Appointment appointment = new Appointment();
    appointment.setAgentId(agent.getId());
    appointment.setCustomerId(customer.getId());
    appointment.setAppointmentDate(date);
    appointment.setTimeSlot(timeSlot);
    appointment.setReason(purpose);

    // Mark as PENDING (admin will approve later)
    appointment.setStatus(AppointmentStatus.PENDING);

    Appointment saved = appointmentRepository.save(appointment);

    // async email notification (doesn't block response)
    emailNotificationService.sendAppointmentPendingEmail(customer, saved);

    TysonAppointmentDto dto = toAppointmentDto(saved);

    response.setText("Your appointment request has been submitted and is pending admin approval.");
    response.setData(dto);
    return response;
}


    private Agent chooseAgent(String agentName, String specialization) {
        List<Agent> allAgents = agentRepository.findAll();

        if (agentName != null) {
            Optional<Agent> byName = allAgents.stream()
                    .filter(a -> a.getName() != null
                            && a.getName().equalsIgnoreCase(agentName))
                    .filter(a -> a.getAvailability() != null
                            && a.getAvailability().equalsIgnoreCase("AVAILABLE"))
                    .findFirst();
            if (byName.isPresent()) {
                return byName.get();
            }
        }

        return allAgents.stream()
                .filter(a -> a.getAvailability() != null
                        && a.getAvailability().equalsIgnoreCase("AVAILABLE"))
                .filter(a -> specialization == null
                        || (a.getSpecialization() != null
                        && a.getSpecialization().equalsIgnoreCase(specialization)))
                .findFirst()
                .orElse(null);
    }

    // ------------------------------------------------------------------------
    // 5) VIEW_APPOINTMENTS -> appointments table (filter using customerId)
    // ------------------------------------------------------------------------

    private TysonResponse<List<TysonAppointmentDto>> handleViewAppointments(Long userId, Map<String, Object> params) {

        TysonResponse<List<TysonAppointmentDto>> response = new TysonResponse<>();
        response.setIntent(TysonIntent.VIEW_APPOINTMENTS);
        response.setUiType(TysonUIType.APPOINTMENT_LIST);

        String range = "UPCOMING";
        if (params != null && params.get("range") != null) {
            range = params.get("range").toString();
        }

        User customer = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Appointment> allAppointments = appointmentRepository.findAll();

        List<Appointment> filtered = allAppointments.stream()
                .filter(a -> a.getCustomerId() != null
                        && Objects.equals(a.getCustomerId(), customer.getId()))
                .collect(Collectors.toList());

        LocalDate today = LocalDate.now();

        switch (range) {
            case "TODAY":
                filtered = filtered.stream()
                        .filter(a -> today.equals(a.getAppointmentDate()))
                        .collect(Collectors.toList());
                break;
            case "ALL":
                // no extra filter
                break;
            case "UPCOMING":
            default:
                filtered = filtered.stream()
                        .filter(a -> a.getAppointmentDate() != null
                                && !a.getAppointmentDate().isBefore(today))
                        .collect(Collectors.toList());
                break;
        }

        if (filtered.isEmpty()) {
            response.setText("You do not have any appointments in this range.");
            response.setData(Collections.emptyList());
            return response;
        }

        List<TysonAppointmentDto> dtoList = filtered.stream()
                .map(this::toAppointmentDto)
                .collect(Collectors.toList());

        response.setText("Here are your appointments.");
        response.setData(dtoList);
        return response;
    }

    private TysonAppointmentDto toAppointmentDto(Appointment a) {
        TysonAppointmentDto dto = new TysonAppointmentDto();
        dto.setId(a.getId());
        dto.setAppointmentDate(a.getAppointmentDate());
        dto.setTimeSlot(a.getTimeSlot());
        dto.setReason(a.getReason());
        dto.setStatus(a.getStatus() != null ? a.getStatus().name() : null);

        String agentName = null;
        if (a.getAgentId() != null) {
            agentName = agentRepository.findById(a.getAgentId())
                    .map(Agent::getName)
                    .orElse(null);
        }
        dto.setAgentName(agentName);

        return dto;
    }

    // ------------------------------------------------------------------------
    // 6) CANCEL_APPOINTMENT -> update appointment status + email
    // ------------------------------------------------------------------------

    private TysonResponse<?> handleCancelAppointment(Long userId, Map<String, Object> params) {

        TysonResponse<Object> response = new TysonResponse<>();
        response.setIntent(TysonIntent.CANCEL_APPOINTMENT);
        response.setUiType(TysonUIType.APPOINTMENT_SUCCESS_CARD);

        if (params == null || params.isEmpty()) {
            response.setText("I need the appointment ID to cancel your appointment.");
            response.setData(null);
            return response;
        }

        Object idObj = params.get("appointmentId");
        Long appointmentId = null;

        if (idObj instanceof Number) {
            appointmentId = ((Number) idObj).longValue();
        } else if (idObj instanceof String) {
            try {
                appointmentId = Long.parseLong((String) idObj);
            } catch (NumberFormatException e) {
                // handled below
            }
        }

        if (appointmentId == null) {
            response.setText("I couldn't identify which appointment to cancel. Please specify the appointment ID.");
            response.setData(null);
            return response;
        }

        User customer = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Optional<Appointment> opt = appointmentRepository.findById(appointmentId);
        if (opt.isEmpty()) {
            response.setText("I could not find an appointment with that ID.");
            response.setData(null);
            return response;
        }

        Appointment appointment = opt.get();

        // Ensure this appointment belongs to the logged-in user
        if (appointment.getCustomerId() == null
                || !Objects.equals(appointment.getCustomerId(), customer.getId())) {
            response.setText("You are not authorized to cancel this appointment.");
            response.setData(null);
            return response;
        }

        if (appointment.getStatus() == AppointmentStatus.CANCELLED) {
            response.setText("This appointment is already cancelled.");
            response.setData(toAppointmentDto(appointment));
            return response;
        }

        appointment.setStatus(AppointmentStatus.CANCELLED);
        Appointment saved = appointmentRepository.save(appointment);

        // async email notification
        emailNotificationService.sendAppointmentCancelledEmail(customer, saved);

        TysonAppointmentDto dto = toAppointmentDto(saved);
        response.setText("Your appointment has been cancelled.");
        response.setData(dto);
        return response;
    }

    // ------------------------------------------------------------------------
    // 7) FAQ & UNKNOWN
    // ------------------------------------------------------------------------

    private TysonResponse<?> handleFaq(Map<String, Object> params) {
        TysonResponse<Object> response = new TysonResponse<>();
        response.setIntent(TysonIntent.FAQ);
        response.setUiType(TysonUIType.CHAT_MESSAGE);

        String topic = params != null && params.get("topic") != null
                ? params.get("topic").toString()
                : "insurance";

        response.setText("Here is some general information about " + topic + ".");
        response.setData(null);
        return response;
    }

    private TysonResponse<?> handleUnknown(String transcript) {
        TysonResponse<Object> response = new TysonResponse<>();
        response.setIntent(TysonIntent.UNKNOWN);
        response.setUiType(TysonUIType.CHAT_MESSAGE);

        String msg = (transcript != null && !transcript.isBlank())
                ? "I'm not sure I understood: \"" + transcript + "\". Could you please rephrase?"
                : "I'm not sure I understood. Could you please rephrase?";

        response.setText(msg);
        response.setData(null);
        return response;
    }
}
