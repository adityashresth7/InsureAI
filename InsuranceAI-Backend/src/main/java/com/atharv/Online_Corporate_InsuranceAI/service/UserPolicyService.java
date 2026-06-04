package com.atharv.Online_Corporate_InsuranceAI.service;

import com.atharv.Online_Corporate_InsuranceAI.Dto.PolicyDetailsDto;
import com.atharv.Online_Corporate_InsuranceAI.entity.UserPolicy;

import java.util.List;
import java.util.Map;

public interface UserPolicyService {

    // ✅ Existing
    UserPolicy buyPolicy(String username, Long policyId, Long agentId);
    List<Map<String, Object>> getPoliciesForUser(String username);

    // ✅ NEW: Admin ke liye - ek policy ke liye jitne customers ne liya + unka detail
    PolicyDetailsDto getPolicyDetailsForAdmin(Long policyId);
}
