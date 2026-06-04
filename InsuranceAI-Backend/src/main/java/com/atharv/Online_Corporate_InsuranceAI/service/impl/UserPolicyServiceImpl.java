package com.atharv.Online_Corporate_InsuranceAI.service.impl;

import com.atharv.Online_Corporate_InsuranceAI.Dto.PolicyCustomerDto;
import com.atharv.Online_Corporate_InsuranceAI.Dto.PolicyDetailsDto;
import com.atharv.Online_Corporate_InsuranceAI.entity.*;
import com.atharv.Online_Corporate_InsuranceAI.repository.AgentRepository;
import com.atharv.Online_Corporate_InsuranceAI.repository.PolicyRepository;
import com.atharv.Online_Corporate_InsuranceAI.repository.UserPolicyRepository;
import com.atharv.Online_Corporate_InsuranceAI.repository.UserRepository;
import com.atharv.Online_Corporate_InsuranceAI.service.UserPolicyService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserPolicyServiceImpl implements UserPolicyService {

    private final UserPolicyRepository userPolicyRepository;
    private final UserRepository userRepository;
    private final PolicyRepository policyRepository;
    private final AgentRepository agentRepository;

    /**
     * ✅ When user buys a policy
     * (Initially marked as PENDING, Agent will later confirm → ACTIVE)
     */
    @Override
    public UserPolicy buyPolicy(String username, Long policyId, Long agentId) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Policy policy = policyRepository.findById(policyId)
                .orElseThrow(() -> new RuntimeException("Policy not found"));

        Agent agent = agentRepository.findById(agentId)
                .orElseThrow(() -> new RuntimeException("Agent not found"));

        UserPolicy userPolicy = new UserPolicy();
        userPolicy.setUser(user);
        userPolicy.setPolicy(policy);
        userPolicy.setAgent(agent);
        userPolicy.setPurchaseDate(LocalDate.now());
        userPolicy.setStatus(PolicyStatus.PENDING_AGENT_CONFIRMATION);

        return userPolicyRepository.save(userPolicy);
    }

    /**
     * ✅ Fetch all policies purchased by the logged-in user
     */
    @Override
    public List<Map<String, Object>> getPoliciesForUser(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<UserPolicy> userPolicies = userPolicyRepository.findByUser(user);
        List<Map<String, Object>> detailedPolicies = new ArrayList<>();

        for (UserPolicy up : userPolicies) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", up.getId());
            map.put("purchaseDate", up.getPurchaseDate());
            map.put("status", up.getStatus().name());  // Convert enum to String for frontend

            // ✅ Policy details
            if (up.getPolicy() != null) {
                Policy policy = up.getPolicy();
                map.put("policyId", policy.getId());
                map.put("policyName", policy.getPolicyName());
                map.put("policyType", policy.getPolicyType());
                map.put("premiumAmount", policy.getPremiumAmount());
                map.put("coverageAmount", policy.getCoverageAmount());
                map.put("durationInYears", policy.getDurationInYears());
            }

            // ✅ Agent info (to show which agent helped purchase)
            if (up.getAgent() != null) {
                map.put("agentName", up.getAgent().getName());
                map.put("agentUsername", up.getAgent().getUsername());
            }

            detailedPolicies.add(map);
        }

        return detailedPolicies;
    }

    /**
     * ✅ Admin: Get one policy + all customers who bought it
     */
    @Override
    public PolicyDetailsDto getPolicyDetailsForAdmin(Long policyId) {
        // 1️⃣ Policy fetch karo
        Policy policy = policyRepository.findById(policyId)
                .orElseThrow(() -> new RuntimeException("Policy not found with id: " + policyId));

        // 2️⃣ Us policy ke sabhi UserPolicy records lao
        List<UserPolicy> userPolicies = userPolicyRepository.findByPolicyId(policyId);

        // 3️⃣ Har record se customer ka detail banao
        List<PolicyCustomerDto> customers = userPolicies.stream()
                .map(up -> {
                    User u = up.getUser();
                    return PolicyCustomerDto.builder()
                            .customerId(u.getId())
                            .username(u.getUsername())
                            .email(u.getEmail())
                            .phone(u.getPhone())
                            .purchaseDate(up.getPurchaseDate())
                            .status(up.getStatus())
                            .build();
                })
                .collect(Collectors.toList());

        // 4️⃣ Final DTO build karo
        return PolicyDetailsDto.builder()
                .policyId(policy.getId())
                .policyName(policy.getPolicyName())
                .policyType(policy.getPolicyType())
                .description(policy.getDescription())
                .premiumAmount(policy.getPremiumAmount())
                .coverageAmount(policy.getCoverageAmount())
                .durationInYears(policy.getDurationInYears())
                .active(policy.isActive())
                .totalCustomers(customers.size())
                .customers(customers)
                .build();
    }
}
