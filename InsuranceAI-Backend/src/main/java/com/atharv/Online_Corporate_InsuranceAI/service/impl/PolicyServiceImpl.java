package com.atharv.Online_Corporate_InsuranceAI.service.impl;

import com.atharv.Online_Corporate_InsuranceAI.entity.Policy;
import com.atharv.Online_Corporate_InsuranceAI.repository.PolicyRepository;
import com.atharv.Online_Corporate_InsuranceAI.service.PolicyService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PolicyServiceImpl implements PolicyService {

    private final PolicyRepository policyRepository;

    @Override
    public Policy addPolicy(Policy policy) {
        return policyRepository.save(policy);
    }

    @Override
    public List<Policy> getAllActivePolicies() {
        return policyRepository.findByActiveTrue();
    }

    @Override
    public Policy updatePolicy(Long id, Policy updatedPolicy) {
        Policy policy = policyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Policy not found"));
        policy.setPolicyName(updatedPolicy.getPolicyName());
        policy.setPolicyType(updatedPolicy.getPolicyType());
        policy.setDescription(updatedPolicy.getDescription());
        policy.setPremiumAmount(updatedPolicy.getPremiumAmount());
        policy.setCoverageAmount(updatedPolicy.getCoverageAmount());
        policy.setDurationInYears(updatedPolicy.getDurationInYears());
        return policyRepository.save(policy);
    }

    @Override
    public void deletePolicy(Long id) {
        policyRepository.deleteById(id);
    }
}

