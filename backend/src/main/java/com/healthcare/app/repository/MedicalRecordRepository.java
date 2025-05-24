package com.healthcare.app.repository;

import com.healthcare.app.entity.Appointment;
import com.healthcare.app.entity.Doctor;
import com.healthcare.app.entity.MedicalRecord;
import com.healthcare.app.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface MedicalRecordRepository extends JpaRepository<MedicalRecord, Long> {
    List<MedicalRecord> findByPatient(Patient patient);
    
    List<MedicalRecord> findByDoctor(Doctor doctor);
    
    Optional<MedicalRecord> findByAppointment(Appointment appointment);
    
    @Query("SELECT m FROM MedicalRecord m WHERE m.patient = :patient ORDER BY m.visitDate DESC")
    List<MedicalRecord> findByPatientOrderByVisitDateDesc(Patient patient);
    
    @Query("SELECT m FROM MedicalRecord m WHERE m.patient = :patient AND m.visitDate >= :startDate AND m.visitDate <= :endDate")
    List<MedicalRecord> findByPatientAndDateRange(Patient patient, LocalDateTime startDate, LocalDateTime endDate);
    
    @Query("SELECT m FROM MedicalRecord m WHERE m.doctor = :doctor AND m.visitDate >= :startDate AND m.visitDate <= :endDate")
    List<MedicalRecord> findByDoctorAndDateRange(Doctor doctor, LocalDateTime startDate, LocalDateTime endDate);
}
