package com.healthcare.app.service;

import com.healthcare.app.entity.Doctor;
import com.healthcare.app.entity.MedicalModel;
import com.healthcare.app.repository.MedicalModelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Service for handling medical model operations
 */
@Service
public class MedicalModelService {

    @Autowired
    private MedicalModelRepository medicalModelRepository;
    
    /**
     * Find all medical models
     */
    public List<MedicalModel> findAll() {
        return medicalModelRepository.findAll();
    }
    
    /**
     * Find medical model by ID
     */
    public MedicalModel findById(Long id) {
        return medicalModelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Medical model not found with id: " + id));
    }
    
    /**
     * Find medical models by category
     */
    public List<MedicalModel> findByCategory(String category) {
        return medicalModelRepository.findByCategory(category);
    }
    
    /**
     * Find medical models by creator
     */
    public List<MedicalModel> findByCreator(Doctor creator) {
        return medicalModelRepository.findByCreator(creator);
    }
    
    /**
     * Find interactive medical models
     */
    public List<MedicalModel> findByIsInteractive(Boolean isInteractive) {
        return medicalModelRepository.findByIsInteractive(isInteractive);
    }
    
    /**
     * Search medical models by keyword
     */
    public List<MedicalModel> searchModels(String keyword) {
        return medicalModelRepository.searchModels(keyword);
    }
    
    /**
     * Find medical models by tag
     */
    public List<MedicalModel> findByTag(String tag) {
        return medicalModelRepository.findByTag(tag);
    }
    
    /**
     * Find top viewed medical models
     */
    public List<MedicalModel> findTopViewedModels() {
        return medicalModelRepository.findTopViewedModels();
    }
    
    /**
     * Find latest medical models
     */
    public List<MedicalModel> findLatestModels() {
        return medicalModelRepository.findLatestModels();
    }
    
    /**
     * Save a medical model
     */
    @Transactional
    public MedicalModel save(MedicalModel model) {
        if (model.getCreatedAt() == null) {
            model.setCreatedAt(LocalDateTime.now());
        }
        model.setUpdatedAt(LocalDateTime.now());
        return medicalModelRepository.save(model);
    }
    
    /**
     * Delete a medical model
     */
    @Transactional
    public void delete(Long id) {
        MedicalModel model = findById(id);
        medicalModelRepository.delete(model);
    }
    
    /**
     * Increment view count
     */
    @Transactional
    public void incrementViewCount(Long id) {
        MedicalModel model = findById(id);
        model.setViewCount(model.getViewCount() + 1);
        medicalModelRepository.save(model);
    }
}
