package com.healthcare.sqlitetest.controller;

import com.healthcare.sqlitetest.entity.Patient;
import com.healthcare.sqlitetest.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/patients")
public class PatientController {

    @Autowired
    private PatientRepository patientRepository;

    @GetMapping
    public ResponseEntity<List<Patient>> getAllPatients() {
        return ResponseEntity.ok(patientRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Patient> getPatientById(@PathVariable Long id) {
        return patientRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    public ResponseEntity<List<Patient>> searchPatients(@RequestParam String name) {
        return ResponseEntity.ok(patientRepository.findByNameContainingIgnoreCase(name));
    }

    @PostMapping
    public ResponseEntity<Patient> createPatient(@RequestBody Patient patient) {
        patient.setCreatedAt(LocalDateTime.now());
        patient.setUpdatedAt(LocalDateTime.now());
        return ResponseEntity.ok(patientRepository.save(patient));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Patient> updatePatient(@PathVariable Long id, @RequestBody Patient patientDetails) {
        return patientRepository.findById(id)
                .map(patient -> {
                    patient.setName(patientDetails.getName());
                    patient.setEmail(patientDetails.getEmail());
                    patient.setDateOfBirth(patientDetails.getDateOfBirth());
                    patient.setGender(patientDetails.getGender());
                    patient.setBloodGroup(patientDetails.getBloodGroup());
                    patient.setContactNumber(patientDetails.getContactNumber());
                    patient.setMedicalHistory(patientDetails.getMedicalHistory());
                    patient.setUpdatedAt(LocalDateTime.now());
                    return ResponseEntity.ok(patientRepository.save(patient));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Boolean>> deletePatient(@PathVariable Long id) {
        return patientRepository.findById(id)
                .map(patient -> {
                    patientRepository.delete(patient);
                    Map<String, Boolean> response = new HashMap<>();
                    response.put("deleted", Boolean.TRUE);
                    return ResponseEntity.ok(response);
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/init")
    public ResponseEntity<Map<String, Object>> initializeTestData() {
        Map<String, Object> response = new HashMap<>();
        
        // Create some test patients
        if (patientRepository.count() == 0) {
            Patient patient1 = new Patient();
            patient1.setName("John Doe");
            patient1.setEmail("john.doe@example.com");
            patient1.setDateOfBirth(LocalDate.of(1980, 1, 15));
            patient1.setGender("Male");
            patient1.setBloodGroup("A+");
            patient1.setContactNumber("123-456-7890");
            patient1.setMedicalHistory("No significant medical history");
            patientRepository.save(patient1);
            
            Patient patient2 = new Patient();
            patient2.setName("Jane Smith");
            patient2.setEmail("jane.smith@example.com");
            patient2.setDateOfBirth(LocalDate.of(1985, 5, 20));
            patient2.setGender("Female");
            patient2.setBloodGroup("O-");
            patient2.setContactNumber("987-654-3210");
            patient2.setMedicalHistory("Allergic to penicillin");
            patientRepository.save(patient2);
            
            response.put("message", "Test data initialized successfully");
            response.put("count", patientRepository.count());
        } else {
            response.put("message", "Test data already exists");
            response.put("count", patientRepository.count());
        }
        
        return ResponseEntity.ok(response);
    }
}
