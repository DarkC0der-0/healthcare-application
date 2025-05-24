package com.healthcare.app.controller;

import com.healthcare.app.dto.request.MedicalModelRequest;
import com.healthcare.app.dto.response.ApiResponse;
import com.healthcare.app.dto.response.MedicalModelDto;
import com.healthcare.app.entity.Doctor;
import com.healthcare.app.entity.MedicalModel;
import com.healthcare.app.repository.DoctorRepository;
import com.healthcare.app.repository.MedicalModelRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/medical-models")
public class MedicalModelController {
    @Autowired
    private MedicalModelRepository medicalModelRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @GetMapping
    @PreAuthorize("hasRole('USER') or hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<MedicalModelDto>>> getAllModels() {
        List<MedicalModel> models = medicalModelRepository.findAll();
        List<MedicalModelDto> modelDtos = models.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Medical models retrieved successfully", modelDtos));
    }

    @GetMapping("/public")
    public ResponseEntity<ApiResponse<List<MedicalModelDto>>> getPublicModels() {
        List<MedicalModel> models = medicalModelRepository.findAll();
        List<MedicalModelDto> modelDtos = models.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Medical models retrieved successfully", modelDtos));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<MedicalModelDto>> getModelById(@PathVariable Long id) {
        MedicalModel model = medicalModelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Medical model not found with id: " + id));
        
        // Increment view count
        model.setViewCount(model.getViewCount() + 1);
        medicalModelRepository.save(model);
        
        return ResponseEntity.ok(ApiResponse.success("Medical model retrieved successfully", convertToDto(model)));
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<ApiResponse<List<MedicalModelDto>>> getModelsByCategory(@PathVariable String category) {
        List<MedicalModel> models = medicalModelRepository.findByCategory(category);
        List<MedicalModelDto> modelDtos = models.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Medical models retrieved successfully", modelDtos));
    }

    @GetMapping("/creator/{creatorId}")
    public ResponseEntity<ApiResponse<List<MedicalModelDto>>> getModelsByCreator(@PathVariable Long creatorId) {
        Doctor creator = doctorRepository.findById(creatorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + creatorId));
        
        List<MedicalModel> models = medicalModelRepository.findByCreator(creator);
        List<MedicalModelDto> modelDtos = models.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Medical models retrieved successfully", modelDtos));
    }

    @GetMapping("/interactive")
    public ResponseEntity<ApiResponse<List<MedicalModelDto>>> getInteractiveModels() {
        List<MedicalModel> models = medicalModelRepository.findByIsInteractive(true);
        List<MedicalModelDto> modelDtos = models.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Interactive medical models retrieved successfully", modelDtos));
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<MedicalModelDto>>> searchModels(@RequestParam String keyword) {
        List<MedicalModel> models = medicalModelRepository.searchModels(keyword);
        List<MedicalModelDto> modelDtos = models.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Medical models retrieved successfully", modelDtos));
    }

    @GetMapping("/tag/{tag}")
    public ResponseEntity<ApiResponse<List<MedicalModelDto>>> getModelsByTag(@PathVariable String tag) {
        List<MedicalModel> models = medicalModelRepository.findByTag(tag);
        List<MedicalModelDto> modelDtos = models.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Medical models retrieved successfully", modelDtos));
    }

    @GetMapping("/top-viewed")
    public ResponseEntity<ApiResponse<List<MedicalModelDto>>> getTopViewedModels() {
        List<MedicalModel> models = medicalModelRepository.findTopViewedModels();
        List<MedicalModelDto> modelDtos = models.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Top viewed medical models retrieved successfully", modelDtos));
    }

    @GetMapping("/latest")
    public ResponseEntity<ApiResponse<List<MedicalModelDto>>> getLatestModels() {
        List<MedicalModel> models = medicalModelRepository.findLatestModels();
        List<MedicalModelDto> modelDtos = models.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success("Latest medical models retrieved successfully", modelDtos));
    }

    @PostMapping
    @PreAuthorize("hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<MedicalModelDto>> createModel(@Valid @RequestBody MedicalModelRequest request) {
        Doctor creator = doctorRepository.findById(request.getCreatorId())
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + request.getCreatorId()));
        
        MedicalModel model = new MedicalModel();
        model.setName(request.getName());
        model.setDescription(request.getDescription());
        model.setCategory(request.getCategory());
        model.setThumbnailUrl(request.getThumbnailUrl());
        model.setModelUrl(request.getModelUrl());
        model.setIsInteractive(request.getIsInteractive());
        model.setTags(request.getTags());
        model.setCreator(creator);
        model.setPublishedDate(request.getPublishedDate());
        model.setViewCount(0);
        model.setCreatedAt(LocalDateTime.now());
        model.setUpdatedAt(LocalDateTime.now());
        
        MedicalModel savedModel = medicalModelRepository.save(model);
        
        return ResponseEntity.ok(ApiResponse.success("Medical model created successfully", convertToDto(savedModel)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<MedicalModelDto>> updateModel(
            @PathVariable Long id, @Valid @RequestBody MedicalModelRequest request) {
        MedicalModel model = medicalModelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Medical model not found with id: " + id));
        
        Doctor creator = doctorRepository.findById(request.getCreatorId())
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + request.getCreatorId()));
        
        model.setName(request.getName());
        model.setDescription(request.getDescription());
        model.setCategory(request.getCategory());
        model.setThumbnailUrl(request.getThumbnailUrl());
        model.setModelUrl(request.getModelUrl());
        model.setIsInteractive(request.getIsInteractive());
        model.setTags(request.getTags());
        model.setCreator(creator);
        model.setPublishedDate(request.getPublishedDate());
        model.setUpdatedAt(LocalDateTime.now());
        
        MedicalModel updatedModel = medicalModelRepository.save(model);
        
        return ResponseEntity.ok(ApiResponse.success("Medical model updated successfully", convertToDto(updatedModel)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('DOCTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<?>> deleteModel(@PathVariable Long id) {
        MedicalModel model = medicalModelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Medical model not found with id: " + id));
        
        medicalModelRepository.delete(model);
        
        return ResponseEntity.ok(ApiResponse.success("Medical model deleted successfully"));
    }

    private MedicalModelDto convertToDto(MedicalModel model) {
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
