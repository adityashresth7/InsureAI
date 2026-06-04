package com.atharv.Online_Corporate_InsuranceAI.Dto;

import java.math.BigDecimal;
import java.util.List;

public class TysonPolicyDetailsDto {

    private Long userPolicyId;        // acts like policyNumber for now
    private String planName;
    private String status;
    private BigDecimal premium;
    private BigDecimal coverageAmount;
    private String coverageSummary;
    private List<String> benefits;

    public Long getUserPolicyId() {
        return userPolicyId;
    }

    public String getPlanName() {
        return planName;
    }

    public String getStatus() {
        return status;
    }

    public BigDecimal getPremium() {
        return premium;
    }

    public BigDecimal getCoverageAmount() {
        return coverageAmount;
    }

    public String getCoverageSummary() {
        return coverageSummary;
    }

    public List<String> getBenefits() {
        return benefits;
    }

    public void setUserPolicyId(Long userPolicyId) {
        this.userPolicyId = userPolicyId;
    }

    public void setPlanName(String planName) {
        this.planName = planName;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public void setPremium(BigDecimal premium) {
        this.premium = premium;
    }

    public void setCoverageAmount(BigDecimal coverageAmount) {
        this.coverageAmount = coverageAmount;
    }

    public void setCoverageSummary(String coverageSummary) {
        this.coverageSummary = coverageSummary;
    }

    public void setBenefits(List<String> benefits) {
        this.benefits = benefits;
    }
}
