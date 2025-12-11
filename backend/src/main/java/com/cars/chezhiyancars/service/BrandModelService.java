package com.cars.chezhiyancars.service;

import com.cars.chezhiyancars.dto.BrandRequest;
import com.cars.chezhiyancars.dto.BrandResponse;
import com.cars.chezhiyancars.dto.ModelRequest;
import com.cars.chezhiyancars.dto.ModelResponse;
import com.cars.chezhiyancars.entity.Brand;
import com.cars.chezhiyancars.entity.Model;
import com.cars.chezhiyancars.repository.BrandRepository;
import com.cars.chezhiyancars.repository.ModelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class BrandModelService {

    @Autowired
    private BrandRepository brandRepository;

    @Autowired
    private ModelRepository modelRepository;

    @Value("${file.upload-dir:uploads}")
    private String uploadDir;

    public List<BrandResponse> getAllBrands() {
        List<Brand> brands = brandRepository.findByIsActiveTrueAndIsArchivedFalseOrderByNameAsc();
        return brands.stream()
                .map(this::mapBrandToResponse)
                .collect(Collectors.toList());
    }

    public List<ModelResponse> getAllModels() {
        List<Model> models = modelRepository.findByIsActiveTrueAndIsArchivedFalseOrderByNameAsc();
        return models.stream()
                .map(this::mapModelToResponse)
                .collect(Collectors.toList());
    }

    public List<ModelResponse> getModelsByBrandId(UUID brandId) {
        List<Model> models = modelRepository.findByBrandIdAndIsActiveTrueAndIsArchivedFalseOrderByNameAsc(brandId);
        return models.stream()
                .map(this::mapModelToResponse)
                .collect(Collectors.toList());
    }

    public BrandResponse getBrandById(UUID brandId) {
        Brand brand = brandRepository.findByIdAndIsArchivedFalse(brandId)
                .orElseThrow(() -> new RuntimeException("Brand not found"));
        return mapBrandToResponse(brand);
    }

    public ModelResponse getModelById(UUID modelId) {
        Model model = modelRepository.findByIdAndIsArchivedFalse(modelId)
                .orElseThrow(() -> new RuntimeException("Model not found"));
        return mapModelToResponse(model);
    }

    @Transactional
    public BrandResponse createBrand(String name, MultipartFile logoFile, Boolean isActive) {
        // Check if brand name already exists
        Optional<Brand> existingBrand = brandRepository.findAll().stream()
                .filter(b -> b.getName().equalsIgnoreCase(name) && !b.getIsArchived())
                .findFirst();
        
        if (existingBrand.isPresent()) {
            throw new RuntimeException("Brand with this name already exists");
        }

        Brand brand = new Brand();
        brand.setName(name);
        brand.setIsActive(isActive != null ? isActive : true);
        brand.setIsArchived(false);

        // Save brand first to get the ID
        Brand savedBrand = brandRepository.save(brand);

        // Handle logo upload if provided
        if (logoFile != null && !logoFile.isEmpty()) {
            // Validate file type
            String contentType = logoFile.getContentType();
            if (contentType == null || !contentType.startsWith("image/")) {
                throw new RuntimeException("Logo file must be an image");
            }
            
            String logoUrl = saveBrandLogo(logoFile, savedBrand.getId());
            savedBrand.setLogoUrl(logoUrl);
            savedBrand = brandRepository.save(savedBrand);
        }
        
        return mapBrandToResponse(savedBrand);
    }

    @Transactional
    public BrandResponse createBrand(BrandRequest brandRequest) {
        // Check if brand name already exists
        Optional<Brand> existingBrand = brandRepository.findAll().stream()
                .filter(b -> b.getName().equalsIgnoreCase(brandRequest.getName()) && !b.getIsArchived())
                .findFirst();
        
        if (existingBrand.isPresent()) {
            throw new RuntimeException("Brand with this name already exists");
        }

        Brand brand = new Brand();
        brand.setName(brandRequest.getName());
        brand.setLogoUrl(brandRequest.getLogoUrl());
        brand.setIsActive(brandRequest.getIsActive() != null ? brandRequest.getIsActive() : true);
        brand.setIsArchived(false);

        Brand savedBrand = brandRepository.save(brand);
        return mapBrandToResponse(savedBrand);
    }

    @Transactional
    public ModelResponse createModel(ModelRequest modelRequest) {
        // Validate brand exists and is not archived
        Brand brand = brandRepository.findByIdAndIsArchivedFalse(modelRequest.getBrandId())
                .orElseThrow(() -> new RuntimeException("Brand not found"));

        // Check if model name already exists for this brand
        Optional<Model> existingModel = modelRepository.findByBrandIdAndIsActiveTrueAndIsArchivedFalseOrderByNameAsc(modelRequest.getBrandId())
                .stream()
                .filter(m -> m.getName().equalsIgnoreCase(modelRequest.getName()))
                .findFirst();

        if (existingModel.isPresent()) {
            throw new RuntimeException("Model with this name already exists for this brand");
        }

        Model model = new Model();
        model.setBrandId(modelRequest.getBrandId());
        model.setName(modelRequest.getName());
        model.setIsActive(modelRequest.getIsActive() != null ? modelRequest.getIsActive() : true);
        model.setIsArchived(false);

        Model savedModel = modelRepository.save(model);
        return mapModelToResponse(savedModel);
    }

    @Transactional
    public BrandResponse updateBrand(UUID brandId, String name, MultipartFile logoFile, Boolean isActive) {
        Brand brand = brandRepository.findByIdAndIsArchivedFalse(brandId)
                .orElseThrow(() -> new RuntimeException("Brand not found"));

        // Check if new name conflicts with existing brand
        if (name != null && !name.equals(brand.getName())) {
            Optional<Brand> existingBrand = brandRepository.findAll().stream()
                    .filter(b -> b.getName().equalsIgnoreCase(name) 
                            && !b.getIsArchived() 
                            && !b.getId().equals(brandId))
                    .findFirst();
            
            if (existingBrand.isPresent()) {
                throw new RuntimeException("Brand with this name already exists");
            }
            brand.setName(name);
        }

        // Handle logo upload if provided
        if (logoFile != null && !logoFile.isEmpty()) {
            // Validate file type
            String contentType = logoFile.getContentType();
            if (contentType == null || !contentType.startsWith("image/")) {
                throw new RuntimeException("Logo file must be an image");
            }
            
            String logoUrl = saveBrandLogo(logoFile, brandId);
            brand.setLogoUrl(logoUrl);
        }

        if (isActive != null) {
            brand.setIsActive(isActive);
        }

        Brand updatedBrand = brandRepository.save(brand);
        return mapBrandToResponse(updatedBrand);
    }

    @Transactional
    public BrandResponse updateBrand(UUID brandId, BrandRequest brandRequest) {
        Brand brand = brandRepository.findByIdAndIsArchivedFalse(brandId)
                .orElseThrow(() -> new RuntimeException("Brand not found"));

        // Check if new name conflicts with existing brand
        if (brandRequest.getName() != null && !brandRequest.getName().equals(brand.getName())) {
            Optional<Brand> existingBrand = brandRepository.findAll().stream()
                    .filter(b -> b.getName().equalsIgnoreCase(brandRequest.getName()) 
                            && !b.getIsArchived() 
                            && !b.getId().equals(brandId))
                    .findFirst();
            
            if (existingBrand.isPresent()) {
                throw new RuntimeException("Brand with this name already exists");
            }
        }

        if (brandRequest.getName() != null) {
            brand.setName(brandRequest.getName());
        }
        if (brandRequest.getLogoUrl() != null) {
            brand.setLogoUrl(brandRequest.getLogoUrl());
        }
        if (brandRequest.getIsActive() != null) {
            brand.setIsActive(brandRequest.getIsActive());
        }

        Brand updatedBrand = brandRepository.save(brand);
        return mapBrandToResponse(updatedBrand);
    }

    @Transactional
    public ModelResponse updateModel(UUID modelId, ModelRequest modelRequest) {
        Model model = modelRepository.findByIdAndIsArchivedFalse(modelId)
                .orElseThrow(() -> new RuntimeException("Model not found"));

        // Validate brand if being changed
        if (modelRequest.getBrandId() != null && !modelRequest.getBrandId().equals(model.getBrandId())) {
            Brand brand = brandRepository.findByIdAndIsArchivedFalse(modelRequest.getBrandId())
                    .orElseThrow(() -> new RuntimeException("Brand not found"));
            model.setBrandId(modelRequest.getBrandId());
        }

        // Check if new name conflicts with existing model for the same brand
        if (modelRequest.getName() != null && !modelRequest.getName().equals(model.getName())) {
            UUID brandIdToCheck = modelRequest.getBrandId() != null ? modelRequest.getBrandId() : model.getBrandId();
            Optional<Model> existingModel = modelRepository.findByBrandIdAndIsActiveTrueAndIsArchivedFalseOrderByNameAsc(brandIdToCheck)
                    .stream()
                    .filter(m -> m.getName().equalsIgnoreCase(modelRequest.getName()) 
                            && !m.getId().equals(modelId))
                    .findFirst();

            if (existingModel.isPresent()) {
                throw new RuntimeException("Model with this name already exists for this brand");
            }
        }

        if (modelRequest.getName() != null) {
            model.setName(modelRequest.getName());
        }
        if (modelRequest.getIsActive() != null) {
            model.setIsActive(modelRequest.getIsActive());
        }

        Model updatedModel = modelRepository.save(model);
        return mapModelToResponse(updatedModel);
    }

    @Transactional
    public void deleteBrand(UUID brandId) {
        Brand brand = brandRepository.findByIdAndIsArchivedFalse(brandId)
                .orElseThrow(() -> new RuntimeException("Brand not found"));
        
        // Soft delete - set is_archived to true
        brand.setIsArchived(true);
        brandRepository.save(brand);
    }

    @Transactional
    public void deleteModel(UUID modelId) {
        Model model = modelRepository.findByIdAndIsArchivedFalse(modelId)
                .orElseThrow(() -> new RuntimeException("Model not found"));
        
        // Soft delete - set is_archived to true
        model.setIsArchived(true);
        modelRepository.save(model);
    }

    private String saveBrandLogo(MultipartFile file, UUID brandId) {
        try {
            // Create upload directory if it doesn't exist
            Path uploadPath = Paths.get(uploadDir, "brands", brandId.toString());
            Files.createDirectories(uploadPath);
            
            // Generate unique filename
            String originalFilename = file.getOriginalFilename();
            String extension = "";
            if (originalFilename != null && originalFilename.contains(".")) {
                extension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }
            String filename = "logo" + extension;
            
            // Save file
            Path filePath = uploadPath.resolve(filename);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
            
            // Return URL
            return String.format("/api/files/brands/%s/%s", brandId.toString(), filename);
        } catch (IOException e) {
            throw new RuntimeException("Failed to save brand logo: " + e.getMessage());
        }
    }

    private BrandResponse mapBrandToResponse(Brand brand) {
        BrandResponse response = new BrandResponse();
        response.setId(brand.getId());
        response.setName(brand.getName());
        response.setLogoUrl(brand.getLogoUrl());
        response.setIsActive(brand.getIsActive());
        response.setCreatedAt(brand.getCreatedAt());
        response.setUpdatedAt(brand.getUpdatedAt());
        return response;
    }

    private ModelResponse mapModelToResponse(Model model) {
        ModelResponse response = new ModelResponse();
        response.setId(model.getId());
        response.setBrandId(model.getBrandId());
        response.setName(model.getName());
        response.setIsActive(model.getIsActive());
        response.setCreatedAt(model.getCreatedAt());
        response.setUpdatedAt(model.getUpdatedAt());
        return response;
    }
}

