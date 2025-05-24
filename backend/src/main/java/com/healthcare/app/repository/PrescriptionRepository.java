package com.healthcare.app.repository;

import com.healthcare.app.entity.MedicalRecord;
import com.healthcare.app.entity.Prescription;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PrescriptionRepository extends JpaRepository<Prescription, Long> {
    List<Prescription> findByMedicalRecord(MedicalRecord medicalRecord);
    
    List<Prescription> findByMedicalRecordId(Long medicalRecordId);
    
    List<Prescription> findByMedicalRecord_PatientId(Long patientId);
}
