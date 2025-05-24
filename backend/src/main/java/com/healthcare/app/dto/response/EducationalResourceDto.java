package com.healthcare.app.dto.response;

import java.time.LocalDateTime;
import java.util.List;

public class EducationalResourceDto {
    private Long id;
    private String title;
    private String description;
    private String category;
    private String thumbnailUrl;
    private String resourceUrl;
    private Integer duration;
    private Boolean isFeatured;
    private List<String> tags;
    private List<MedicalModelDto> relatedModels;
    private Long authorId;
    private String authorName;
    private LocalDateTime publishedDate;
    private Integer viewCount;
    
    public EducationalResourceDto() {
    }
    
    public EducationalResourceDto(Long id, String title, String description, String category,
                                String thumbnailUrl, String resourceUrl, Integer duration,
                                Boolean isFeatured, List<String> tags, List<MedicalModelDto> relatedModels,
                                Long authorId, String authorName, LocalDateTime publishedDate,
                                Integer viewCount) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.category = category;
        this.thumbnailUrl = thumbnailUrl;
        this.resourceUrl = resourceUrl;
        this.duration = duration;
        this.isFeatured = isFeatured;
        this.tags = tags;
        this.relatedModels = relatedModels;
        this.authorId = authorId;
        this.authorName = authorName;
        this.publishedDate = publishedDate;
        this.viewCount = viewCount;
    }
    
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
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
    
    public List<MedicalModelDto> getRelatedModels() {
        return relatedModels;
    }
    
    public void setRelatedModels(List<MedicalModelDto> relatedModels) {
        this.relatedModels = relatedModels;
    }
    
    public Long getAuthorId() {
        return authorId;
    }
    
    public void setAuthorId(Long authorId) {
        this.authorId = authorId;
    }
    
    public String getAuthorName() {
        return authorName;
    }
    
    public void setAuthorName(String authorName) {
        this.authorName = authorName;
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
