package com.atharv.Online_Corporate_InsuranceAI.service;

import com.atharv.Online_Corporate_InsuranceAI.entity.Policy;

import java.util.List;

public interface PolicyService {
    Policy addPolicy(Policy policy);
    List<Policy> getAllActivePolicies();
    Policy updatePolicy(Long id, Policy policy);
    void deletePolicy(Long id);
}
