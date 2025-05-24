package com.healthcare.app.repository;

import com.healthcare.app.entity.AvailabilitySlot;
import com.healthcare.app.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AvailabilitySlotRepository extends JpaRepository<AvailabilitySlot, Long> {
    List<AvailabilitySlot> findByDoctor(Doctor doctor);
    
    List<AvailabilitySlot> findByDoctorAndIsBooked(Doctor doctor, Boolean isBooked);
    
    @Query("SELECT a FROM AvailabilitySlot a WHERE a.doctor = :doctor AND a.startTime >= :startDate AND a.startTime <= :endDate")
    List<AvailabilitySlot> findByDoctorAndDateRange(Doctor doctor, LocalDateTime startDate, LocalDateTime endDate);
    
    @Query("SELECT a FROM AvailabilitySlot a WHERE a.doctor = :doctor AND a.isBooked = false AND a.startTime >= :startDate AND a.startTime <= :endDate")
    List<AvailabilitySlot> findAvailableSlotsByDoctorAndDateRange(Doctor doctor, LocalDateTime startDate, LocalDateTime endDate);
}
