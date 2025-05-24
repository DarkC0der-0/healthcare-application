package com.healthcare.app.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class EducationalResourceRequest {
    @NotBlank
    private String title;
    
    @NotBlank
    private String description;
    
    @NotBlank
    private String category;
    
    private String thumbnailUrl;
    private String resourceUrl;
    private Integer duration;
    private Boolean isFeatured = false;
    
    private List<String> tags = new ArrayList<>();
    private List<Long> relatedModelIds = new ArrayList<>();
    
    @NotNull
    private Long authorId;
    
    private LocalDateTime publishedDate = LocalDateTime.now();
    
    public EducationalResourceRequest() {
    }
    
    public EducationalResourceRequest(String title, String description, String category, String thumbnailUrl,
                                     String resourceUrl, Integer duration, Boolean isFeatured, List<String> tags,
                                     List<Long> relatedModelIds, Long authorId, LocalDateTime publishedDate) {
        this.title = title;
        this.description = description;
        this.category = category;
        this.thumbnailUrl = thumbnailUrl;
        this.resourceUrl = resourceUrl;
        this.duration = duration;
        this.isFeatured = isFeatured;
        this.tags = tags;
        this.relatedModelIds = relatedModelIds;
        this.authorId = authorId;
        this.publishedDate = publishedDate;
    }
    
    public String getTitle() {
        return title;
    }
    
    public void setTitle(String title) {
        this.title = title;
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
    
    public String getResourceUrl() {
        return resourceUrl;
    }
    
    public void setResourceUrl(String resourceUrl) {
        this.resourceUrl = resourceUrl;
    }
    
    public Integer getDuration() {
        return duration;
    }
    
    public void setDuration(Integer duration) {
        this.duration = duration;
    }
    
    public Boolean getIsFeatured() {
        return isFeatured;
    }
    
    public void setIsFeatured(Boolean isFeatured) {
        this.isFeatured = isFeatured;
    }
    
    public List<String> getTags() {
        return tags;
    }
    
    public void setTags(List<String> tags) {
        this.tags = tags;
    }
    
    public List<Long> getRelatedModelIds() {
        return relatedModelIds;
    }
    
    public void setRelatedModelIds(List<Long> relatedModelIds) {
        this.relatedModelIds = relatedModelIds;
    }
    
    public Long getAuthorId() {
        return authorId;
    }
    
    public void setAuthorId(Long authorId) {
        this.authorId = authorId;
    }
    
    public LocalDateTime getPublishedDate() {
        return publishedDate;
    }
    
    public void setPublishedDate(LocalDateTime publishedDate) {
        this.publishedDate = publishedDate;
    }
}
