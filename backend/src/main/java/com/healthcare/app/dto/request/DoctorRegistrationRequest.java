package com.healthcare.app.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class DoctorRegistrationRequest {
    @NotBlank
    @Size(min = 3, max = 50)
    private String username;

    @NotBlank
    @Size(max = 100)
    @Email
    private String email;

    @NotBlank
    @Size(min = 6, max = 120)
    private String password;

    @NotBlank
    private String name;
    
    @NotBlank
    private String specialization;
    
    @NotBlank
    private String qualification;
    
    private String experience;
    
    @NotBlank
    private String licenseNumber;
    
    private String contactNumber;
    private String bio;
    private String hospitalAffiliation;
    private String address;
    private String consultationFee;
    
    public DoctorRegistrationRequest() {
    }
    
    public DoctorRegistrationRequest(String username, String email, String password, String name,
                                   String specialization, String qualification, String experience,
                                   String licenseNumber, String contactNumber, String bio,
                                   String hospitalAffiliation, String address, String consultationFee) {
        this.username = username;
        this.email = email;
        this.password = password;
        this.name = name;
        this.specialization = specialization;
        this.qualification = qualification;
        this.experience = experience;
        this.licenseNumber = licenseNumber;
        this.contactNumber = contactNumber;
        this.bio = bio;
        this.hospitalAffiliation = hospitalAffiliation;
        this.address = address;
        this.consultationFee = consultationFee;
    }
    
    public String getUsername() {
        return username;
    }
    
    public void setUsername(String username) {
        this.username = username;
    }
    
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
    
    public String getPassword() {
        return password;
    }
    
    public void setPassword(String password) {
        this.password = password;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public String getSpecialization() {
        return specialization;
    }
    
    public void setSpecialization(String specialization) {
        this.specialization = specialization;
    }
    
    public String getQualification() {
        return qualification;
    }
    
    public void setQualification(String qualification) {
        this.qualification = qualification;
    }
    
    public String getExperience() {
        return experience;
    }
    
    public void setExperience(String experience) {
        this.experience = experience;
    }
    
    public String getLicenseNumber() {
        return licenseNumber;
    }
    
    public void setLicenseNumber(String licenseNumber) {
        this.licenseNumber = licenseNumber;
    }
    
    public String getContactNumber() {
        return contactNumber;
    }
    
    public void setContactNumber(String contactNumber) {
        this.contactNumber = contactNumber;
    }
    
    public String getBio() {
        return bio;
    }
    
    public void setBio(String bio) {
        this.bio = bio;
    }
    
    public String getHospitalAffiliation() {
        return hospitalAffiliation;
    }
    
    public void setHospitalAffiliation(String hospitalAffiliation) {
        this.hospitalAffiliation = hospitalAffiliation;
    }
    
    public String getAddress() {
        return address;
    }
    
    public void setAddress(String address) {
        this.address = address;
    }
    
    public String getConsultationFee() {
        return consultationFee;
    }
    
    public void setConsultationFee(String consultationFee) {
        this.consultationFee = consultationFee;
    }
}
