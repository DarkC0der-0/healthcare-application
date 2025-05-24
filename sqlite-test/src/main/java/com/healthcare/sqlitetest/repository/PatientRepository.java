package com.healthcare.sqlitetest.repository;

import com.healthcare.sqlitetest.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PatientRepository extends JpaRepository<Patient, Long> {
    List<Patient> findByNameContainingIgnoreCase(String name);
    List<Patient> findByEmail(String email);
    List<Patient> findByGender(String gender);
    List<Patient> findByBloodGroup(String bloodGroup);
}
