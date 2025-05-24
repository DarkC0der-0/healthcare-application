package com.healthcare.app.controller;

import com.healthcare.app.dto.request.DoctorRegistrationRequest;
import com.healthcare.app.dto.response.ApiResponse;
import com.healthcare.app.dto.response.DoctorDto;
import com.healthcare.app.entity.Doctor;
import com.healthcare.app.entity.Role;
import com.healthcare.app.entity.User;
import com.healthcare.app.repository.DoctorRepository;
import com.healthcare.app.repository.RoleRepository;
import com.healthcare.app.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/doctors")
public class DoctorController {
    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PasswordEncoder encoder;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<DoctorDto>>> getAllDoctors() {
        List<Doctor> doctors = doctorRepository.findAll();
        List<DoctorDto> doctorDtos = doctors.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Doctors retrieved successfully", doctorDtos));
    }

    @GetMapping("/public")
    public ResponseEntity<ApiResponse<List<DoctorDto>>> getPublicDoctors() {
        List<Doctor> doctors = doctorRepository.findByIsAvailable(true);
        List<DoctorDto> doctorDtos = doctors.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Doctors retrieved successfully", doctorDtos));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<DoctorDto>> getDoctorById(@PathVariable Long id) {
        Doctor doctor = doctorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + id));
        
        return ResponseEntity.ok(ApiResponse.success("Doctor retrieved successfully", convertToDto(doctor)));
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<DoctorDto>>> searchDoctors(@RequestParam String keyword) {
        List<Doctor> doctors = doctorRepository.searchDoctors(keyword);
        List<DoctorDto> doctorDtos = doctors.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Doctors retrieved successfully", doctorDtos));
    }

    @GetMapping("/specialization/{specialization}")
    public ResponseEntity<ApiResponse<List<DoctorDto>>> getDoctorsBySpecialization(@PathVariable String specialization) {
        List<Doctor> doctors = doctorRepository.findBySpecialization(specialization);
        List<DoctorDto> doctorDtos = doctors.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Doctors retrieved successfully", doctorDtos));
    }

    @GetMapping("/top-rated")
    public ResponseEntity<ApiResponse<List<DoctorDto>>> getTopRatedDoctors() {
        List<Doctor> doctors = doctorRepository.findTopRatedDoctors();
        List<DoctorDto> doctorDtos = doctors.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Top rated doctors retrieved successfully", doctorDtos));
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<?>> registerDoctor(@Valid @RequestBody DoctorRegistrationRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            return ResponseEntity
                    .badRequest()
                    .body(ApiResponse.error("Error: Username is already taken!"));
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            return ResponseEntity
                    .badRequest()
                    .body(ApiResponse.error("Error: Email is already in use!"));
        }

        // Create new user account
        User user = new User(request.getUsername(),
                             request.getEmail(),
                             encoder.encode(request.getPassword()));

        Set<Role> roles = new HashSet<>();
        Role doctorRole = roleRepository.findByName(Role.ERole.ROLE_DOCTOR)
                .orElseThrow(() -> new RuntimeException("Error: Doctor role is not found."));
        roles.add(doctorRole);
        
        Role userRole = roleRepository.findByName(Role.ERole.ROLE_USER)
                .orElseThrow(() -> new RuntimeException("Error: User role is not found."));
        roles.add(userRole);

        user.setRoles(roles);
        userRepository.save(user);

        // Create doctor profile
        Doctor doctor = new Doctor();
        doctor.setUser(user);
        doctor.setName(request.getName());
        doctor.setSpecialization(request.getSpecialization());
        doctor.setQualification(request.getQualification());
        doctor.setExperience(request.getExperience());
        doctor.setLicenseNumber(request.getLicenseNumber());
        doctor.setContactNumber(request.getContactNumber());
        doctor.setBio(request.getBio());
        doctor.setHospitalAffiliation(request.getHospitalAffiliation());
        doctor.setAddress(request.getAddress());
        doctor.setConsultationFee(request.getConsultationFee());
        doctor.setIsAvailable(true);
        doctor.setRating(0.0);
        doctor.setCreatedAt(LocalDateTime.now());
        doctor.setUpdatedAt(LocalDateTime.now());

        doctorRepository.save(doctor);

        return ResponseEntity.ok(ApiResponse.success("Doctor registered successfully!"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<DoctorDto>> updateDoctor(@PathVariable Long id, @Valid @RequestBody DoctorDto doctorDto) {
        Doctor doctor = doctorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + id));
        
        doctor.setName(doctorDto.getName());
        doctor.setSpecialization(doctorDto.getSpecialization());
        doctor.setQualification(doctorDto.getQualification());
        doctor.setExperience(doctorDto.getExperience());
        doctor.setLicenseNumber(doctorDto.getLicenseNumber());
        doctor.setContactNumber(doctorDto.getContactNumber());
        doctor.setProfilePicture(doctorDto.getProfilePicture());
        doctor.setBio(doctorDto.getBio());
        doctor.setHospitalAffiliation(doctorDto.getHospitalAffiliation());
        doctor.setAddress(doctorDto.getAddress());
        doctor.setConsultationFee(doctorDto.getConsultationFee());
        doctor.setIsAvailable(doctorDto.getIsAvailable());
        doctor.setUpdatedAt(LocalDateTime.now());
        
        Doctor updatedDoctor = doctorRepository.save(doctor);
        
        return ResponseEntity.ok(ApiResponse.success("Doctor updated successfully", convertToDto(updatedDoctor)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<?>> deleteDoctor(@PathVariable Long id) {
        Doctor doctor = doctorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + id));
        
        doctorRepository.delete(doctor);
        
        return ResponseEntity.ok(ApiResponse.success("Doctor deleted successfully"));
    }

    private DoctorDto convertToDto(Doctor doctor) {
        DoctorDto dto = new DoctorDto();
        dto.setId(doctor.getId());
        dto.setUserId(doctor.getUser().getId());
        dto.setName(doctor.getName());
        dto.setSpecialization(doctor.getSpecialization());
        dto.setQualification(doctor.getQualification());
        dto.setExperience(doctor.getExperience());
        dto.setLicenseNumber(doctor.getLicenseNumber());
        dto.setContactNumber(doctor.getContactNumber());
        dto.setProfilePicture(doctor.getProfilePicture());
        dto.setBio(doctor.getBio());
        dto.setHospitalAffiliation(doctor.getHospitalAffiliation());
        dto.setAddress(doctor.getAddress());
        dto.setConsultationFee(doctor.getConsultationFee());
        dto.setIsAvailable(doctor.getIsAvailable());
        dto.setRating(doctor.getRating());
        return dto;
    }
}
