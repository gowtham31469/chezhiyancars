package com.cars.chezhiyancars.service;

import com.cars.chezhiyancars.dto.*;
import com.cars.chezhiyancars.entity.Car;
import com.cars.chezhiyancars.entity.CarFeature;
import com.cars.chezhiyancars.entity.CarImageGallery;
import com.cars.chezhiyancars.entity.User;
import com.cars.chezhiyancars.repository.CarFeatureRepository;
import com.cars.chezhiyancars.repository.CarImageGalleryRepository;
import com.cars.chezhiyancars.repository.CarRepository;
import com.cars.chezhiyancars.repository.UserRepository;
import com.cars.chezhiyancars.security.SecurityContextUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class CarService {

    @Autowired
    private CarRepository carRepository;

    @Autowired
    private CarImageGalleryRepository carImageGalleryRepository;

    @Autowired
    private CarFeatureRepository carFeatureRepository;

    @Autowired
    private UserRepository userRepository;

    @Value("${file.upload-dir:uploads}")
    private String uploadDir;

    @Value("${server.port:8082}")
    private String serverPort;

    private UUID getCompanyIdFromAuthenticatedUser() {
        String email = SecurityContextUtil.getCurrentUserEmail();
        if (email == null) {
            throw new RuntimeException("User not authenticated");
        }
        User user = userRepository.findByEmailAndIsArchivedFalse(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        if (user.getCompanyId() == null) {
            throw new RuntimeException("User does not have a company assigned");
        }
        return user.getCompanyId();
    }

    @Transactional
    public CarResponse createCar(CarRequest carRequest) {
        UUID companyId = getCompanyIdFromAuthenticatedUser();
        Car car = new Car();
        mapCarRequestToEntity(carRequest, car);
        car.setCompanyId(companyId);
        
        Car savedCar = carRepository.save(car);
        
        // Save features
        if (carRequest.getFeatures() != null && !carRequest.getFeatures().isEmpty()) {
            List<CarFeature> features = carRequest.getFeatures().stream()
                .map(featReq -> {
                    CarFeature feat = new CarFeature();
                    feat.setCarId(savedCar.getId());
                    feat.setCompanyId(companyId);
                    feat.setFeatureName(featReq.getFeatureName());
                    feat.setFeatureCategory(featReq.getFeatureCategory());
                    feat.setDisplayOrder(featReq.getDisplayOrder() != null ? featReq.getDisplayOrder() : 0);
                    return feat;
                })
                .collect(Collectors.toList());
            carFeatureRepository.saveAll(features);
        }
        
        return mapCarToResponse(savedCar);
    }

    public CarResponse getCarById(UUID carId) {
        UUID companyId = getCompanyIdFromAuthenticatedUser();
        Car car = carRepository.findByIdAndIsArchivedFalse(carId)
            .orElseThrow(() -> new RuntimeException("Car not found"));
        
        if (!car.getCompanyId().equals(companyId)) {
            throw new RuntimeException("Unauthorized access to car");
        }
        
        return mapCarToResponse(car);
    }

    public PaginatedResponse<CarResponse> getAllCars(int page, int size) {
        UUID companyId = getCompanyIdFromAuthenticatedUser();
        Pageable pageable = PageRequest.of(page, size);
        Page<Car> carPage = carRepository.findByCompanyIdAndIsArchivedFalse(companyId, pageable);
        
        List<CarResponse> carResponses = carPage.getContent().stream()
            .map(this::mapCarToResponse)
            .collect(Collectors.toList());
        
        PaginatedResponse<CarResponse> paginatedResponse = new PaginatedResponse<>(
            carResponses,
            carPage.getNumber(),
            carPage.getSize(),
            carPage.getTotalElements(),
            carPage.getTotalPages(),
            carPage.hasNext(),
            carPage.hasPrevious()
        );
        
        return paginatedResponse;
    }

    @Transactional
    public CarResponse updateCar(UUID carId, CarRequest carRequest) {
        UUID companyId = getCompanyIdFromAuthenticatedUser();
        Car car = carRepository.findByIdAndIsArchivedFalse(carId)
            .orElseThrow(() -> new RuntimeException("Car not found"));
        
        if (!car.getCompanyId().equals(companyId)) {
            throw new RuntimeException("Unauthorized access to car");
        }
        
        mapCarRequestToEntity(carRequest, car);
        Car updatedCar = carRepository.save(car);
        
        // Update features - delete old and create new
        carFeatureRepository.deleteByCarId(carId);
        if (carRequest.getFeatures() != null && !carRequest.getFeatures().isEmpty()) {
            List<CarFeature> features = carRequest.getFeatures().stream()
                .map(featReq -> {
                    CarFeature feat = new CarFeature();
                    feat.setCarId(carId);
                    feat.setCompanyId(companyId);
                    feat.setFeatureName(featReq.getFeatureName());
                    feat.setFeatureCategory(featReq.getFeatureCategory());
                    feat.setDisplayOrder(featReq.getDisplayOrder() != null ? featReq.getDisplayOrder() : 0);
                    return feat;
                })
                .collect(Collectors.toList());
            carFeatureRepository.saveAll(features);
        }
        
        return mapCarToResponse(updatedCar);
    }

    @Transactional
    public void deleteCar(UUID carId) {
        UUID companyId = getCompanyIdFromAuthenticatedUser();
        Car car = carRepository.findByIdAndIsArchivedFalse(carId)
            .orElseThrow(() -> new RuntimeException("Car not found"));
        
        if (!car.getCompanyId().equals(companyId)) {
            throw new RuntimeException("Unauthorized access to car");
        }
        
        // Soft delete - set is_archived to true
        car.setIsArchived(true);
        carRepository.save(car);
    }

    @Transactional
    public CarImageGalleryResponse addCarImage(UUID carId, MultipartFile imageFile, Integer displayOrder) {
        UUID companyId = getCompanyIdFromAuthenticatedUser();
        Car car = carRepository.findByIdAndIsArchivedFalse(carId)
            .orElseThrow(() -> new RuntimeException("Car not found"));
        
        if (!car.getCompanyId().equals(companyId)) {
            throw new RuntimeException("Unauthorized access to car");
        }
        
        if (imageFile == null || imageFile.isEmpty()) {
            throw new RuntimeException("Image file is required");
        }
        
        // Validate file type
        String contentType = imageFile.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            throw new RuntimeException("File must be an image");
        }
        
        // Save file
        String imageUrl = saveImageFile(imageFile, carId);
        
        CarImageGallery image = new CarImageGallery();
        image.setCarId(carId);
        image.setCompanyId(companyId);
        image.setImageUrl(imageUrl);
        image.setDisplayOrder(displayOrder != null ? displayOrder : 0);
        
        CarImageGallery savedImage = carImageGalleryRepository.save(image);
        
        CarImageGalleryResponse response = new CarImageGalleryResponse();
        response.setId(savedImage.getId());
        response.setCarId(savedImage.getCarId());
        response.setImageUrl(savedImage.getImageUrl());
        response.setDisplayOrder(savedImage.getDisplayOrder());
        
        return response;
    }
    
    private String saveImageFile(MultipartFile file, UUID carId) {
        try {
            // Create upload directory if it doesn't exist
            Path uploadPath = Paths.get(uploadDir, "cars", carId.toString());
            Files.createDirectories(uploadPath);
            
            // Generate unique filename
            String originalFilename = file.getOriginalFilename();
            String extension = "";
            if (originalFilename != null && originalFilename.contains(".")) {
                extension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }
            String filename = UUID.randomUUID().toString() + extension;
            
            // Save file
            Path filePath = uploadPath.resolve(filename);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
            
            // Return URL
            return String.format("/api/files/cars/%s/%s", carId.toString(), filename);
        } catch (IOException e) {
            throw new RuntimeException("Failed to save image file: " + e.getMessage());
        }
    }

    public List<CarImageGalleryResponse> getCarImages(UUID carId) {
        UUID companyId = getCompanyIdFromAuthenticatedUser();
        Car car = carRepository.findByIdAndIsArchivedFalse(carId)
            .orElseThrow(() -> new RuntimeException("Car not found"));
        
        if (!car.getCompanyId().equals(companyId)) {
            throw new RuntimeException("Unauthorized access to car");
        }
        
        List<CarImageGallery> images = carImageGalleryRepository.findByCarIdOrderByDisplayOrderAsc(carId);
        return images.stream()
            .map(img -> {
                CarImageGalleryResponse imgResp = new CarImageGalleryResponse();
                imgResp.setId(img.getId());
                imgResp.setCarId(img.getCarId());
                imgResp.setImageUrl(img.getImageUrl());
                imgResp.setDisplayOrder(img.getDisplayOrder());
                return imgResp;
            })
            .collect(Collectors.toList());
    }

    @Transactional
    public void deleteCarImage(UUID carId, UUID imageId) {
        UUID companyId = getCompanyIdFromAuthenticatedUser();
        Car car = carRepository.findByIdAndIsArchivedFalse(carId)
            .orElseThrow(() -> new RuntimeException("Car not found"));
        
        if (!car.getCompanyId().equals(companyId)) {
            throw new RuntimeException("Unauthorized access to car");
        }
        
        CarImageGallery image = carImageGalleryRepository.findById(imageId)
            .orElseThrow(() -> new RuntimeException("Image not found"));
        
        if (!image.getCarId().equals(carId)) {
            throw new RuntimeException("Image does not belong to this car");
        }
        
        carImageGalleryRepository.delete(image);
    }

    private void mapCarRequestToEntity(CarRequest request, Car car) {
        if (request.getManufacturingYear() != null) car.setManufacturingYear(request.getManufacturingYear());
        if (request.getManufacturingMonth() != null) car.setManufacturingMonth(request.getManufacturingMonth());
        if (request.getRegistrationYear() != null) car.setRegistrationYear(request.getRegistrationYear());
        if (request.getRegistrationMonth() != null) car.setRegistrationMonth(request.getRegistrationMonth());
        if (request.getKmDriven() != null) car.setKmDriven(request.getKmDriven());
        if (request.getFuelType() != null) car.setFuelType(request.getFuelType());
        if (request.getTransmission() != null) car.setTransmission(request.getTransmission());
        if (request.getOwnerCount() != null) car.setOwnerCount(request.getOwnerCount());
        if (request.getInsuranceValidityDate() != null) car.setInsuranceValidityDate(request.getInsuranceValidityDate());
        if (request.getInsuranceAvailable() != null) car.setInsuranceAvailable(request.getInsuranceAvailable());
        if (request.getRto() != null) car.setRto(request.getRto());
        if (request.getLocation() != null) car.setLocation(request.getLocation());
        if (request.getHasAlloyWheels() != null) car.setHasAlloyWheels(request.getHasAlloyWheels());
        if (request.getTyreCondition() != null) car.setTyreCondition(request.getTyreCondition());
        if (request.getServiceRecordAvailable() != null) car.setServiceRecordAvailable(request.getServiceRecordAvailable());
        if (request.getVariant() != null) car.setVariant(request.getVariant());
        if (request.getLoanAmountMax() != null) car.setLoanAmountMax(request.getLoanAmountMax());
        if (request.getFeatured() != null) car.setFeatured(request.getFeatured());
        if (request.getDescription() != null) car.setDescription(request.getDescription());
        if (request.getPrice() != null) car.setPrice(request.getPrice());
    }

    private CarResponse mapCarToResponse(Car car) {
        CarResponse response = new CarResponse();
        response.setId(car.getId());
        response.setCompanyId(car.getCompanyId());
        response.setManufacturingYear(car.getManufacturingYear());
        response.setManufacturingMonth(car.getManufacturingMonth());
        response.setRegistrationYear(car.getRegistrationYear());
        response.setRegistrationMonth(car.getRegistrationMonth());
        response.setKmDriven(car.getKmDriven());
        response.setFuelType(car.getFuelType());
        response.setTransmission(car.getTransmission());
        response.setOwnerCount(car.getOwnerCount());
        response.setInsuranceValidityDate(car.getInsuranceValidityDate());
        response.setInsuranceAvailable(car.getInsuranceAvailable());
        response.setRto(car.getRto());
        response.setLocation(car.getLocation());
        response.setHasAlloyWheels(car.getHasAlloyWheels());
        response.setTyreCondition(car.getTyreCondition());
        response.setServiceRecordAvailable(car.getServiceRecordAvailable());
        response.setVariant(car.getVariant());
        response.setLoanAmountMax(car.getLoanAmountMax());
        response.setFeatured(car.getFeatured());
        response.setDescription(car.getDescription());
        response.setPrice(car.getPrice());
        response.setCreatedAt(car.getCreatedAt());
        response.setUpdatedAt(car.getUpdatedAt());
        
        // Load images
        List<CarImageGallery> images = carImageGalleryRepository.findByCarIdOrderByDisplayOrderAsc(car.getId());
        response.setImages(images.stream()
            .map(img -> {
                CarImageGalleryResponse imgResp = new CarImageGalleryResponse();
                imgResp.setId(img.getId());
                imgResp.setCarId(img.getCarId());
                imgResp.setImageUrl(img.getImageUrl());
                imgResp.setDisplayOrder(img.getDisplayOrder());
                return imgResp;
            })
            .collect(Collectors.toList()));
        
        // Load features
        List<CarFeature> features = carFeatureRepository.findByCarIdOrderByDisplayOrderAsc(car.getId());
        response.setFeatures(features.stream()
            .map(feat -> {
                CarFeatureResponse featResp = new CarFeatureResponse();
                featResp.setId(feat.getId());
                featResp.setCarId(feat.getCarId());
                featResp.setFeatureName(feat.getFeatureName());
                featResp.setFeatureCategory(feat.getFeatureCategory());
                featResp.setDisplayOrder(feat.getDisplayOrder());
                return featResp;
            })
            .collect(Collectors.toList()));
        
        return response;
    }
}

