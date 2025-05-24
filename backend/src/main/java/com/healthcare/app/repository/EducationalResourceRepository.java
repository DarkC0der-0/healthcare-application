package com.healthcare.app.repository;

import com.healthcare.app.entity.Doctor;
import com.healthcare.app.entity.EducationalResource;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EducationalResourceRepository extends JpaRepository<EducationalResource, Long> {
    List<EducationalResource> findByCategory(String category);
    
    List<EducationalResource> findByAuthor(Doctor author);
    
    List<EducationalResource> findByIsFeatured(Boolean isFeatured);
    
    @Query("SELECT e FROM EducationalResource e WHERE LOWER(e.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(e.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<EducationalResource> searchResources(String keyword);
    
    @Query("SELECT e FROM EducationalResource e JOIN e.tags t WHERE LOWER(t) = LOWER(:tag)")
    List<EducationalResource> findByTag(String tag);
    
    @Query("SELECT e FROM EducationalResource e ORDER BY e.viewCount DESC")
    List<EducationalResource> findTopViewedResources();
    
    @Query("SELECT e FROM EducationalResource e ORDER BY e.publishedDate DESC")
    List<EducationalResource> findLatestResources();
}
