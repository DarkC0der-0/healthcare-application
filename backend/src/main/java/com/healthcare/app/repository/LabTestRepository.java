package com.healthcare.app.repository;

import com.healthcare.app.entity.LabTest;
import com.healthcare.app.entity.MedicalRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LabTestRepository extends JpaRepository<LabTest, Long> {
    List<LabTest> findByMedicalRecord(MedicalRecord medicalRecord);
    
    List<LabTest> findByMedicalRecordId(Long medicalRecordId);
    
    List<LabTest> findByMedicalRecord_PatientId(Long patientId);
    
    List<LabTest> findByStatus(String status);
}
