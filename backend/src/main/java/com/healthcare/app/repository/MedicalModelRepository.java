package com.healthcare.app.repository;

import com.healthcare.app.entity.Doctor;
import com.healthcare.app.entity.MedicalModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MedicalModelRepository extends JpaRepository<MedicalModel, Long> {
    /**
     * Find models by category
     */
    List<MedicalModel> findByCategory(String category);
    
    /**
     * Find models by creator
     */
    List<MedicalModel> findByCreator(Doctor creator);
    
    /**
     * Find interactive models
     */
    List<MedicalModel> findByIsInteractive(Boolean isInteractive);
    
    /**
     * Search models by keyword in name or description
     */
    @Query("SELECT m FROM MedicalModel m WHERE " +
           "LOWER(m.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(m.description) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(m.category) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<MedicalModel> searchModels(@Param("keyword") String keyword);
    
    /**
     * Find models by tag
     */
    @Query("SELECT DISTINCT m FROM MedicalModel m JOIN m.tags t WHERE LOWER(t) = LOWER(:tag)")
    List<MedicalModel> findByTag(@Param("tag") String tag);
    
    /**
     * Find top viewed models
     */
    @Query("SELECT m FROM MedicalModel m ORDER BY m.viewCount DESC")
    List<MedicalModel> findTopViewedModels();
    
    /**
     * Find latest models
     */
    @Query("SELECT m FROM MedicalModel m ORDER BY m.createdAt DESC")
    List<MedicalModel> findLatestModels();
}
