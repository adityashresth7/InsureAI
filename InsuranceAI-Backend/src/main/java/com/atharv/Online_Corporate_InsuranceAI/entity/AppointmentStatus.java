package com.atharv.Online_Corporate_InsuranceAI.entity;

public enum AppointmentStatus {
	SCHEDULED,
    PENDING,     // user-created, waiting admin approval
    CONFIRMED,   // approved by admin
    REJECTED,    // rejected by admin
    CANCELLED,   // cancelled by user/admin
    COMPLETED,   // (optional) appointment finished
    EXPIRED      // (optional) time passed without completion
}
