package com.healthcare.app.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class MedicalModelRequest {
    @NotBlank
    private String name;
    
    @NotBlank
    private String description;
    
    @NotBlank
    private String category;
    
    private String thumbnailUrl;
    private String modelUrl;
    private Boolean isInteractive = true;
    
    private List<String> tags = new ArrayList<>();
    
    @NotNull
    private Long creatorId;
    
    private LocalDateTime publishedDate = LocalDateTime.now();
    
    public MedicalModelRequest() {
    }
    
    public MedicalModelRequest(String name, String description, String category,
                             String thumbnailUrl, String modelUrl, Boolean isInteractive,
                             List<String> tags, Long creatorId, LocalDateTime publishedDate) {
        this.name = name;
        this.description = description;
        this.category = category;
        this.thumbnailUrl = thumbnailUrl;
        this.modelUrl = modelUrl;
        this.isInteractive = isInteractive;
        this.tags = tags;
        this.creatorId = creatorId;
        this.publishedDate = publishedDate;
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
    
    public LocalDateTime getPublishedDate() {
        return publishedDate;
    }
    
    public void setPublishedDate(LocalDateTime publishedDate) {
        this.publishedDate = publishedDate;
    }
}
