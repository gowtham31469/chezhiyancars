package com.cars.chezhiyancars.controller;

import com.cars.chezhiyancars.dto.ApiResponse;
import com.cars.chezhiyancars.dto.BrandResponse;
import com.cars.chezhiyancars.dto.ModelRequest;
import com.cars.chezhiyancars.dto.ModelResponse;
import com.cars.chezhiyancars.service.BrandModelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api")
public class BrandModelController {

    @Autowired
    private BrandModelService brandModelService;

    @GetMapping("/brands")
    public ResponseEntity<ApiResponse<List<BrandResponse>>> getAllBrands() {
        try {
            List<BrandResponse> brands = brandModelService.getAllBrands();
            return ResponseEntity.ok(ApiResponse.success("Brands retrieved successfully", brands));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/models")
    public ResponseEntity<ApiResponse<List<ModelResponse>>> getAllModels() {
        try {
            List<ModelResponse> models = brandModelService.getAllModels();
            return ResponseEntity.ok(ApiResponse.success("Models retrieved successfully", models));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/brands/{brandId}/models")
    public ResponseEntity<ApiResponse<List<ModelResponse>>> getModelsByBrandId(@PathVariable UUID brandId) {
        try {
            List<ModelResponse> models = brandModelService.getModelsByBrandId(brandId);
            return ResponseEntity.ok(ApiResponse.success("Models retrieved successfully", models));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/brands/{id}")
    public ResponseEntity<ApiResponse<BrandResponse>> getBrandById(@PathVariable UUID id) {
        try {
            BrandResponse brand = brandModelService.getBrandById(id);
            return ResponseEntity.ok(ApiResponse.success("Brand retrieved successfully", brand));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/models/{id}")
    public ResponseEntity<ApiResponse<ModelResponse>> getModelById(@PathVariable UUID id) {
        try {
            ModelResponse model = brandModelService.getModelById(id);
            return ResponseEntity.ok(ApiResponse.success("Model retrieved successfully", model));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping(value = "/brands", consumes = "multipart/form-data")
    public ResponseEntity<ApiResponse<BrandResponse>> createBrand(
            @RequestParam("name") String name,
            @RequestParam(value = "logo", required = false) MultipartFile logoFile,
            @RequestParam(value = "isActive", required = false, defaultValue = "true") Boolean isActive) {
        try {
            BrandResponse response = brandModelService.createBrand(name, logoFile, isActive);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(ApiResponse.success("Brand created successfully", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping("/models")
    public ResponseEntity<ApiResponse<ModelResponse>> createModel(@RequestBody ModelRequest modelRequest) {
        try {
            ModelResponse response = brandModelService.createModel(modelRequest);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(ApiResponse.success("Model created successfully", response));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @PutMapping(value = "/brands/{id}", consumes = "multipart/form-data")
    public ResponseEntity<ApiResponse<BrandResponse>> updateBrand(
            @PathVariable UUID id,
            @RequestParam(value = "name", required = false) String name,
            @RequestParam(value = "logo", required = false) MultipartFile logoFile,
            @RequestParam(value = "isActive", required = false) Boolean isActive) {
        try {
            BrandResponse response = brandModelService.updateBrand(id, name, logoFile, isActive);
            return ResponseEntity.ok(ApiResponse.success("Brand updated successfully", response));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @PutMapping("/models/{id}")
    public ResponseEntity<ApiResponse<ModelResponse>> updateModel(@PathVariable UUID id, @RequestBody ModelRequest modelRequest) {
        try {
            ModelResponse response = brandModelService.updateModel(id, modelRequest);
            return ResponseEntity.ok(ApiResponse.success("Model updated successfully", response));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/brands/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteBrand(@PathVariable UUID id) {
        try {
            brandModelService.deleteBrand(id);
            return ResponseEntity.ok(ApiResponse.success("Brand deleted successfully", null));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/models/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteModel(@PathVariable UUID id) {
        try {
            brandModelService.deleteModel(id);
            return ResponseEntity.ok(ApiResponse.success("Model deleted successfully", null));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
}

