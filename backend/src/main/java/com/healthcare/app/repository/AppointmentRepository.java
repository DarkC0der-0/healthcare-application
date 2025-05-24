package com.healthcare.app.repository;

import com.healthcare.app.entity.Appointment;
import com.healthcare.app.entity.Doctor;
import com.healthcare.app.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByPatient(Patient patient);
    
    List<Appointment> findByDoctor(Doctor doctor);
    
    List<Appointment> findByPatientAndStatus(Patient patient, Appointment.AppointmentStatus status);
    
    List<Appointment> findByDoctorAndStatus(Doctor doctor, Appointment.AppointmentStatus status);
    
    @Query("SELECT a FROM Appointment a WHERE a.doctor = :doctor AND a.startTime >= :startDate AND a.startTime <= :endDate")
    List<Appointment> findByDoctorAndDateRange(Doctor doctor, LocalDateTime startDate, LocalDateTime endDate);
    
    @Query("SELECT a FROM Appointment a WHERE a.patient = :patient AND a.startTime >= :startDate AND a.startTime <= :endDate")
    List<Appointment> findByPatientAndDateRange(Patient patient, LocalDateTime startDate, LocalDateTime endDate);
    
    @Query("SELECT a FROM Appointment a WHERE a.status = 'SCHEDULED' AND a.startTime <= :dateTime")
    List<Appointment> findUpcomingAppointments(LocalDateTime dateTime);
    
    List<Appointment> findByAppointmentId(String appointmentId);
}
