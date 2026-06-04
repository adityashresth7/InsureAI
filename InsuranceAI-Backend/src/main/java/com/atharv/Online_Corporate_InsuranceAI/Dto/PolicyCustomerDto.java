package com.atharv.Online_Corporate_InsuranceAI.Dto;

import com.atharv.Online_Corporate_InsuranceAI.entity.PolicyStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PolicyCustomerDto {

    private Long customerId;
    private String username;
    private String email;
    private String phone;

    private LocalDate purchaseDate;
    private PolicyStatus status;
}
