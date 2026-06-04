package com.atharv.Online_Corporate_InsuranceAI.Dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PolicyDetailsDto {

    private Long policyId;
    private String policyName;
    private String policyType;
    private String description;

    private Double premiumAmount;
    private Double coverageAmount;
    private Integer durationInYears;
    private boolean active;

    private long totalCustomers;
    private List<PolicyCustomerDto> customers;
}
