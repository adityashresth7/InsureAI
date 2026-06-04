package com.atharv.Online_Corporate_InsuranceAI.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Policy {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String policyName;
    private String policyType;     // e.g. Health, Life, Vehicle, Corporate etc.
    private String description;

    private Double premiumAmount;  // e.g. ₹1200 per month
    private Double coverageAmount; // e.g. ₹5,00,000 coverage

    private Integer durationInYears; // policy duration

    private LocalDate createdDate = LocalDate.now();

    private boolean active = true; // for admin to deactivate without deleting
}

