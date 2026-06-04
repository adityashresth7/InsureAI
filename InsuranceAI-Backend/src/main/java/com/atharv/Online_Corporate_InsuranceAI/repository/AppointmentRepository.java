package com.atharv.Online_Corporate_InsuranceAI.repository;

import com.atharv.Online_Corporate_InsuranceAI.entity.Appointment;
import com.atharv.Online_Corporate_InsuranceAI.entity.AppointmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
  List<Appointment> findByCustomerId(Long customerId);
  List<Appointment> findByAgentId(Long agentId);
  List<Appointment> findByAppointmentDateBeforeAndStatusNot(LocalDate date, AppointmentStatus status);
  List<Appointment> findByAgentIdAndAppointmentDateAfterOrAppointmentDateEquals(Long agentId, LocalDate date1, LocalDate date2);
}