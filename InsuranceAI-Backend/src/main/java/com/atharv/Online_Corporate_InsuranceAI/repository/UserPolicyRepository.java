package com.atharv.Online_Corporate_InsuranceAI.repository;

import com.atharv.Online_Corporate_InsuranceAI.entity.UserPolicy;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserPolicyRepository extends JpaRepository<UserPolicy, Long> {

    List<UserPolicy> findByUser(com.atharv.Online_Corporate_InsuranceAI.entity.User user);

    boolean existsByUserIdAndPolicyId(Long userId, Long policyId);

    List<UserPolicy> findByAgentId(Long agentId);

    // ✅ naya: is policy ke saare mappings
    List<UserPolicy> findByPolicyId(Long policyId);

    // ✅ optional: agar sirf count chahiye ho kabhi
    long countByPolicyId(Long policyId);
}
