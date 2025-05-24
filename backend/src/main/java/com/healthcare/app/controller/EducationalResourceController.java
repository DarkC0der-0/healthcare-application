package com.healthcare.app.controller;

import com.healthcare.app.dto.request.EducationalResourceRequest;
import com.healthcare.app.dto.response.ApiResponse;
import com.healthcare.app.dto.response.EducationalResourceDto;
import com.healthcare.app.dto.response.MedicalModelDto;
import com.healthcare.app.entity.Doctor;
import com.healthcare.app.entity.EducationalResource;
import com.healthcare.app.entity.MedicalModel;
import com.healthcare.app.repository.DoctorRepository;
import com.healthcare.app.repository.EducationalResourceRepository;
import com.healthcare.app.repository.MedicalModelRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/educational-resources")
public class EducationalResourceController {
    @Autowired
    private EducationalResourceRepository educationalResourceRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private MedicalModelRepository medicalModelRepository;

    @GetMapping
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<EducationalResourceDto>>> getAllResources() {
        List<EducationalResource> resources = educationalResourceRepository.findAll();
        List<EducationalResourceDto> resourceDtos = resources.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Educational resources retrieved successfully", resourceDtos));
    }

    @GetMapping("/public")
    public ResponseEntity<ApiResponse<List<EducationalResourceDto>>> getPublicResources() {
        List<EducationalResource> resources = educationalResourceRepository.findAll();
        List<EducationalResourceDto> resourceDtos = resources.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Educational resources retrieved successfully", resourceDtos));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<EducationalResourceDto>> getResourceById(@PathVariable Long id) {
        EducationalResource resource = educationalResourceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Educational resource not found with id: " + id));
        
        // Increment view count
        resource.setViewCount(resource.getViewCount() + 1);
        educationalResourceRepository.save(resource);
        
        return ResponseEntity.ok(ApiResponse.success("Educational resource retrieved successfully", convertToDto(resource)));
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<ApiResponse<List<EducationalResourceDto>>> getResourcesByCategory(@PathVariable String category) {
        List<EducationalResource> resources = educationalResourceRepository.findByCategory(category);
        List<EducationalResourceDto> resourceDtos = resources.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Educational resources retrieved successfully", resourceDtos));
    }

    @GetMapping("/author/{authorId}")
    public ResponseEntity<ApiResponse<List<EducationalResourceDto>>> getResourcesByAuthor(@PathVariable Long authorId) {
        Doctor author = doctorRepository.findById(authorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + authorId));
        
        List<EducationalResource> resources = educationalResourceRepository.findByAuthor(author);
        List<EducationalResourceDto> resourceDtos = resources.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Educational resources retrieved successfully", resourceDtos));
    }

    @GetMapping("/featured")
    public ResponseEntity<ApiResponse<List<EducationalResourceDto>>> getFeaturedResources() {
        List<EducationalResource> resources = educationalResourceRepository.findByIsFeatured(true);
        List<EducationalResourceDto> resourceDtos = resources.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Featured educational resources retrieved successfully", resourceDtos));
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<EducationalResourceDto>>> searchResources(@RequestParam String keyword) {
        List<EducationalResource> resources = educationalResourceRepository.searchResources(keyword);
        List<EducationalResourceDto> resourceDtos = resources.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Educational resources retrieved successfully", resourceDtos));
    }

    @GetMapping("/tag/{tag}")
    public ResponseEntity<ApiResponse<List<EducationalResourceDto>>> getResourcesByTag(@PathVariable String tag) {
        List<EducationalResource> resources = educationalResourceRepository.findByTag(tag);
        List<EducationalResourceDto> resourceDtos = resources.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Educational resources retrieved successfully", resourceDtos));
    }

    @GetMapping("/top-viewed")
    public ResponseEntity<ApiResponse<List<EducationalResourceDto>>> getTopViewedResources() {
        List<EducationalResource> resources = educationalResourceRepository.findTopViewedResources();
        List<EducationalResourceDto> resourceDtos = resources.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Top viewed educational resources retrieved successfully", resourceDtos));
    }

    @GetMapping("/latest")
    public ResponseEntity<ApiResponse<List<EducationalResourceDto>>> getLatestResources() {
        List<EducationalResource> resources = educationalResourceRepository.findLatestResources();
        List<EducationalResourceDto> resourceDtos = resources.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Latest educational resources retrieved successfully", resourceDtos));
    }

    @PostMapping
    @PreAuthorize("hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<EducationalResourceDto>> createResource(@Valid @RequestBody EducationalResourceRequest request) {
        Doctor author = doctorRepository.findById(request.getAuthorId())
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + request.getAuthorId()));
        
        EducationalResource resource = new EducationalResource();
        resource.setTitle(request.getTitle());
        resource.setDescription(request.getDescription());
        resource.setCategory(request.getCategory());
        resource.setThumbnailUrl(request.getThumbnailUrl());
        resource.setResourceUrl(request.getResourceUrl());
        resource.setDuration(request.getDuration());
        resource.setIsFeatured(request.getIsFeatured());
        resource.setTags(request.getTags());
        resource.setAuthor(author);
        resource.setPublishedDate(request.getPublishedDate());
        resource.setViewCount(0);
        resource.setCreatedAt(LocalDateTime.now());
        resource.setUpdatedAt(LocalDateTime.now());
        
        // Add related models if any
        if (request.getRelatedModelIds() != null && !request.getRelatedModelIds().isEmpty()) {
            List<MedicalModel> relatedModels = new ArrayList<>();
            for (Long modelId : request.getRelatedModelIds()) {
                MedicalModel model = medicalModelRepository.findById(modelId)
                        .orElseThrow(() -> new RuntimeException("Medical model not found with id: " + modelId));
                relatedModels.add(model);
            }
            resource.setRelatedModels(relatedModels);
        }
        
        EducationalResource savedResource = educationalResourceRepository.save(resource);
        
        return ResponseEntity.ok(ApiResponse.success("Educational resource created successfully", convertToDto(savedResource)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<EducationalResourceDto>> updateResource(
            @PathVariable Long id, @Valid @RequestBody EducationalResourceRequest request) {
        EducationalResource resource = educationalResourceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Educational resource not found with id: " + id));
        
        Doctor author = doctorRepository.findById(request.getAuthorId())
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + request.getAuthorId()));
        
        resource.setTitle(request.getTitle());
        resource.setDescription(request.getDescription());
        resource.setCategory(request.getCategory());
        resource.setThumbnailUrl(request.getThumbnailUrl());
        resource.setResourceUrl(request.getResourceUrl());
        resource.setDuration(request.getDuration());
        resource.setIsFeatured(request.getIsFeatured());
        resource.setTags(request.getTags());
        resource.setAuthor(author);
        resource.setPublishedDate(request.getPublishedDate());
        resource.setUpdatedAt(LocalDateTime.now());
        
        // Update related models if any
        if (request.getRelatedModelIds() != null) {
            List<MedicalModel> relatedModels = new ArrayList<>();
            for (Long modelId : request.getRelatedModelIds()) {
                MedicalModel model = medicalModelRepository.findById(modelId)
                        .orElseThrow(() -> new RuntimeException("Medical model not found with id: " + modelId));
                relatedModels.add(model);
            }
            resource.setRelatedModels(relatedModels);
        }
        
        EducationalResource updatedResource = educationalResourceRepository.save(resource);
        
        return ResponseEntity.ok(ApiResponse.success("Educational resource updated successfully", convertToDto(updatedResource)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<?>> deleteResource(@PathVariable Long id) {
        EducationalResource resource = educationalResourceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Educational resource not found with id: " + id));
        
        educationalResourceRepository.delete(resource);
        
        return ResponseEntity.ok(ApiResponse.success("Educational resource deleted successfully"));
    }

    private EducationalResourceDto convertToDto(EducationalResource resource) {
        EducationalResourceDto dto = new EducationalResourceDto();
        dto.setId(resource.getId());
        dto.setTitle(resource.getTitle());
        dto.setDescription(resource.getDescription());
        dto.setCategory(resource.getCategory());
        dto.setThumbnailUrl(resource.getThumbnailUrl());
        dto.setResourceUrl(resource.getResourceUrl());
        dto.setDuration(resource.getDuration());
        dto.setIsFeatured(resource.getIsFeatured());
        dto.setTags(resource.getTags());
        dto.setAuthorId(resource.getAuthor().getId());
        dto.setAuthorName(resource.getAuthor().getName());
        dto.setPublishedDate(resource.getPublishedDate());
        dto.setViewCount(resource.getViewCount());
        
        // Convert related models to DTOs
        if (resource.getRelatedModels() != null && !resource.getRelatedModels().isEmpty()) {
            List<MedicalModelDto> relatedModelDtos = resource.getRelatedModels().stream()
                    .map(this::convertModelToDto)
                    .collect(Collectors.toList());
            dto.setRelatedModels(relatedModelDtos);
        } else {
            dto.setRelatedModels(new ArrayList<>());
        }
        
        return dto;
    }
    
    private MedicalModelDto convertModelToDto(MedicalModel model) {
        MedicalModelDto dto = new MedicalModelDto();
        dto.setId(model.getId());
        dto.setName(model.getName());
        dto.setDescription(model.getDescription());
        dto.setCategory(model.getCategory());
        dto.setThumbnailUrl(model.getThumbnailUrl());
        dto.setModelUrl(model.getModelUrl());
        dto.setIsInteractive(model.getIsInteractive());
        dto.setTags(model.getTags());
        dto.setCreatorId(model.getCreator().getId());
        dto.setCreatorName(model.getCreator().getName());
        dto.setPublishedDate(model.getPublishedDate());
        dto.setViewCount(model.getViewCount());
        return dto;
    }
}
