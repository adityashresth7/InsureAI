package com.atharv.Online_Corporate_InsuranceAI.repository;

import com.atharv.Online_Corporate_InsuranceAI.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
}
