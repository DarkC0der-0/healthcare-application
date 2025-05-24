package com.healthcare.app.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "medical_models")
public class MedicalModel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private String category;
    private String thumbnailUrl;
    private String modelUrl;
    private Boolean isInteractive = true;
    
    @ElementCollection
    @CollectionTable(name = "model_tags", joinColumns = @JoinColumn(name = "model_id"))
    @Column(name = "tag")
    private List<String> tags = new ArrayList<>();
    
    @ManyToMany(mappedBy = "relatedModels")
    private List<EducationalResource> resources = new ArrayList<>();
    
    @ManyToOne
    @JoinColumn(name = "creator_id")
    private Doctor creator;
    
    private LocalDateTime publishedDate;
    private Integer viewCount = 0;
    
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    public MedicalModel() {
    }
    
    public MedicalModel(Long id, String name, String description, String category, String thumbnailUrl,
                       String modelUrl, Boolean isInteractive, List<String> tags,
                       List<EducationalResource> resources, Doctor creator, LocalDateTime publishedDate,
                       Integer viewCount, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.category = category;
        this.thumbnailUrl = thumbnailUrl;
        this.modelUrl = modelUrl;
        this.isInteractive = isInteractive;
        this.tags = tags;
        this.resources = resources;
        this.creator = creator;
        this.publishedDate = publishedDate;
        this.viewCount = viewCount;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
    
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    
    public String getCategory() {
        return category;
    }
    
    public void setCategory(String category) {
        this.category = category;
    }
    
    public String getThumbnailUrl() {
        return thumbnailUrl;
    }
    
    public void setThumbnailUrl(String thumbnailUrl) {
        this.thumbnailUrl = thumbnailUrl;
    }
    
    public String getModelUrl() {
        return modelUrl;
    }
    
    public void setModelUrl(String modelUrl) {
        this.modelUrl = modelUrl;
    }
    
    public Boolean getIsInteractive() {
        return isInteractive;
    }
    
    public void setIsInteractive(Boolean isInteractive) {
        this.isInteractive = isInteractive;
    }
    
    public List<String> getTags() {
        return tags;
    }
    
    public void setTags(List<String> tags) {
        this.tags = tags;
    }
    
    public List<EducationalResource> getResources() {
        return resources;
    }
    
    public void setResources(List<EducationalResource> resources) {
        this.resources = resources;
    }
    
    public Doctor getCreator() {
        return creator;
    }
    
    public void setCreator(Doctor creator) {
        this.creator = creator;
    }
    
    public LocalDateTime getPublishedDate() {
        return publishedDate;
    }
    
    public void setPublishedDate(LocalDateTime publishedDate) {
        this.publishedDate = publishedDate;
    }
    
    public Integer getViewCount() {
        return viewCount;
    }
    
    public void setViewCount(Integer viewCount) {
        this.viewCount = viewCount;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
