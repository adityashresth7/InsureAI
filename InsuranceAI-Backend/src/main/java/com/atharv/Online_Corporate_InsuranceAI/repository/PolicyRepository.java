package com.atharv.Online_Corporate_InsuranceAI.repository;

import com.atharv.Online_Corporate_InsuranceAI.entity.Policy;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PolicyRepository extends JpaRepository<Policy, Long> {
    List<Policy> findByActiveTrue();
}
