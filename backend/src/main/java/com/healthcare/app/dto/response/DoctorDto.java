package com.healthcare.app.dto.response;

public class DoctorDto {
    private Long id;
    private Long userId;
    private String name;
    private String specialization;
    private String qualification;
    private String experience;
    private String licenseNumber;
    private String contactNumber;
    private String profilePicture;
    private String bio;
    private String hospitalAffiliation;
    private String address;
    private String consultationFee;
    private Boolean isAvailable;
    private Double rating;
    
    public DoctorDto() {
    }
    
    public DoctorDto(Long id, Long userId, String name, String specialization, String qualification,
                   String experience, String licenseNumber, String contactNumber, String profilePicture,
                   String bio, String hospitalAffiliation, String address, String consultationFee,
                   Boolean isAvailable, Double rating) {
        this.id = id;
        this.userId = userId;
        this.name = name;
        this.specialization = specialization;
        this.qualification = qualification;
        this.experience = experience;
        this.licenseNumber = licenseNumber;
        this.contactNumber = contactNumber;
        this.profilePicture = profilePicture;
        this.bio = bio;
        this.hospitalAffiliation = hospitalAffiliation;
        this.address = address;
        this.consultationFee = consultationFee;
        this.isAvailable = isAvailable;
        this.rating = rating;
    }
    
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public Long getUserId() {
        return userId;
    }
    
    public void setUserId(Long userId) {
        this.userId = userId;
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
    
    public String getProfilePicture() {
        return profilePicture;
    }
    
    public void setProfilePicture(String profilePicture) {
        this.profilePicture = profilePicture;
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
    
    public Boolean getIsAvailable() {
        return isAvailable;
    }
    
    public void setIsAvailable(Boolean isAvailable) {
        this.isAvailable = isAvailable;
    }
    
    public Double getRating() {
        return rating;
    }
    
    public void setRating(Double rating) {
        this.rating = rating;
    }
}
