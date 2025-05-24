package com.healthcare.app.dto.response;

import java.time.LocalDateTime;
import java.util.List;

public class MedicalRecordDto {
    private Long id;
    private Long patientId;
    private String patientName;
    private Long doctorId;
    private String doctorName;
    private Long appointmentId;
    private String diagnosis;
    private String treatment;
    private String notes;
    private List<PrescriptionDto> prescriptions;
    private List<LabTestDto> labTests;
    private LocalDateTime visitDate;
    private LocalDateTime nextVisitDate;
    
    public MedicalRecordDto() {
    }
    
    public MedicalRecordDto(Long id, Long patientId, String patientName, Long doctorId, String doctorName,
                          Long appointmentId, String diagnosis, String treatment, String notes,
                          List<PrescriptionDto> prescriptions, List<LabTestDto> labTests,
                          LocalDateTime visitDate, LocalDateTime nextVisitDate) {
        this.id = id;
        this.patientId = patientId;
        this.patientName = patientName;
        this.doctorId = doctorId;
        this.doctorName = doctorName;
        this.appointmentId = appointmentId;
        this.diagnosis = diagnosis;
        this.treatment = treatment;
        this.notes = notes;
        this.prescriptions = prescriptions;
        this.labTests = labTests;
        this.visitDate = visitDate;
        this.nextVisitDate = nextVisitDate;
    }
    
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public Long getPatientId() {
        return patientId;
    }
    
    public void setPatientId(Long patientId) {
        this.patientId = patientId;
    }
    
    public String getPatientName() {
        return patientName;
    }
    
    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }
    
    public Long getDoctorId() {
        return doctorId;
    }
    
    public void setDoctorId(Long doctorId) {
        this.doctorId = doctorId;
    }
    
    public String getDoctorName() {
        return doctorName;
    }
    
    public void setDoctorName(String doctorName) {
        this.doctorName = doctorName;
    }
    
    public Long getAppointmentId() {
        return appointmentId;
    }
    
    public void setAppointmentId(Long appointmentId) {
        this.appointmentId = appointmentId;
    }
    
    public String getDiagnosis() {
        return diagnosis;
    }
    
    public void setDiagnosis(String diagnosis) {
        this.diagnosis = diagnosis;
    }
    
    public String getTreatment() {
        return treatment;
    }
    
    public void setTreatment(String treatment) {
        this.treatment = treatment;
    }
    
    public String getNotes() {
        return notes;
    }
    
    public void setNotes(String notes) {
        this.notes = notes;
    }
    
    public List<PrescriptionDto> getPrescriptions() {
        return prescriptions;
    }
    
    public void setPrescriptions(List<PrescriptionDto> prescriptions) {
        this.prescriptions = prescriptions;
    }
    
    public List<LabTestDto> getLabTests() {
        return labTests;
    }
    
    public void setLabTests(List<LabTestDto> labTests) {
        this.labTests = labTests;
    }
    
    public LocalDateTime getVisitDate() {
        return visitDate;
    }
    
    public void setVisitDate(LocalDateTime visitDate) {
        this.visitDate = visitDate;
    }
    
    public LocalDateTime getNextVisitDate() {
        return nextVisitDate;
    }
    
    public void setNextVisitDate(LocalDateTime nextVisitDate) {
        this.nextVisitDate = nextVisitDate;
    }
}
