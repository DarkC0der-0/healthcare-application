package com.healthcare.app.dto.response;

import java.time.LocalDateTime;
import java.util.List;

public class MedicalModelDto {
    private Long id;
    private String name;
    private String description;
    private String category;
    private String thumbnailUrl;
    private String modelUrl;
    private Boolean isInteractive;
    private List<String> tags;
    private Long creatorId;
    private String creatorName;
    private LocalDateTime publishedDate;
    private Integer viewCount;
    
    public MedicalModelDto() {
    }
    
    public MedicalModelDto(Long id, String name, String description, String category, String thumbnailUrl,
                          String modelUrl, Boolean isInteractive, List<String> tags, Long creatorId,
                          String creatorName, LocalDateTime publishedDate, Integer viewCount) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.category = category;
        this.thumbnailUrl = thumbnailUrl;
        this.modelUrl = modelUrl;
        this.isInteractive = isInteractive;
        this.tags = tags;
        this.creatorId = creatorId;
        this.creatorName = creatorName;
        this.publishedDate = publishedDate;
        this.viewCount = viewCount;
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
    
    public Long getCreatorId() {
        return creatorId;
    }
    
    public void setCreatorId(Long creatorId) {
        this.creatorId = creatorId;
    }
    
    public String getCreatorName() {
        return creatorName;
    }
    
    public void setCreatorName(String creatorName) {
        this.creatorName = creatorName;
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
}
