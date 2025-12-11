package com.cars.chezhiyancars.controller;

import com.cars.chezhiyancars.dto.ApiResponse;
import com.cars.chezhiyancars.dto.CarImageGalleryResponse;
import com.cars.chezhiyancars.dto.CarRequest;
import com.cars.chezhiyancars.dto.CarResponse;
import com.cars.chezhiyancars.dto.PaginatedResponse;
import com.cars.chezhiyancars.service.CarService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/cars")
public class CarController {

    @Autowired
    private CarService carService;

    @PostMapping
    public ResponseEntity<ApiResponse<CarResponse>> createCar(@RequestBody CarRequest carRequest) {
        try {
            CarResponse response = carService.createCar(carRequest);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(ApiResponse.success("Car created successfully", response));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping
    public ResponseEntity<ApiResponse<PaginatedResponse<CarResponse>>> getAllCars(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            PaginatedResponse<CarResponse> cars = carService.getAllCars(page, size);
            return ResponseEntity.ok(ApiResponse.success("Cars retrieved successfully", cars));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<CarResponse>> getCarById(@PathVariable UUID id) {
        try {
            CarResponse car = carService.getCarById(id);
            return ResponseEntity.ok(ApiResponse.success("Car retrieved successfully", car));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<CarResponse>> updateCar(@PathVariable UUID id, @RequestBody CarRequest carRequest) {
        try {
            CarResponse response = carService.updateCar(id, carRequest);
            return ResponseEntity.ok(ApiResponse.success("Car updated successfully", response));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteCar(@PathVariable UUID id) {
        try {
            carService.deleteCar(id);
            return ResponseEntity.ok(ApiResponse.success("Car deleted successfully", null));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping(value = "/{id}/images", consumes = "multipart/form-data")
    public ResponseEntity<ApiResponse<CarImageGalleryResponse>> addCarImage(
            @PathVariable UUID id,
            @RequestParam("image") MultipartFile imageFile,
            @RequestParam(value = "displayOrder", required = false, defaultValue = "0") Integer displayOrder) {
        try {
            CarImageGalleryResponse response = carService.addCarImage(id, imageFile, displayOrder);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(ApiResponse.success("Image added successfully", response));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/{id}/images")
    public ResponseEntity<ApiResponse<List<CarImageGalleryResponse>>> getCarImages(@PathVariable UUID id) {
        try {
            List<CarImageGalleryResponse> images = carService.getCarImages(id);
            return ResponseEntity.ok(ApiResponse.success("Images retrieved successfully", images));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/{id}/images/{imageId}")
    public ResponseEntity<ApiResponse<Void>> deleteCarImage(
            @PathVariable UUID id,
            @PathVariable UUID imageId) {
        try {
            carService.deleteCarImage(id, imageId);
            return ResponseEntity.ok(ApiResponse.success("Image deleted successfully", null));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
}

