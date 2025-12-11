package com.cars.chezhiyancars.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public class CarResponse {
    private UUID id;
    private UUID companyId;
    private Integer manufacturingYear;
    private String manufacturingMonth;
    private Integer registrationYear;
    private String registrationMonth;
    private Integer kmDriven;
    private String fuelType;
    private String transmission;
    private Integer ownerCount;
    private LocalDate insuranceValidityDate;
    private Boolean insuranceAvailable;
    private String rto;
    private String location;
    private Boolean hasAlloyWheels;
    private String tyreCondition;
    private Boolean serviceRecordAvailable;
    private String variant;
    private BigDecimal loanAmountMax;
    private Boolean featured;
    private String description;
    private BigDecimal price;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<CarImageGalleryResponse> images;
    private List<CarFeatureResponse> features;

    // Getters and Setters
    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public UUID getCompanyId() {
        return companyId;
    }

    public void setCompanyId(UUID companyId) {
        this.companyId = companyId;
    }

    public Integer getManufacturingYear() {
        return manufacturingYear;
    }

    public void setManufacturingYear(Integer manufacturingYear) {
        this.manufacturingYear = manufacturingYear;
    }

    public String getManufacturingMonth() {
        return manufacturingMonth;
    }

    public void setManufacturingMonth(String manufacturingMonth) {
        this.manufacturingMonth = manufacturingMonth;
    }

    public Integer getRegistrationYear() {
        return registrationYear;
    }

    public void setRegistrationYear(Integer registrationYear) {
        this.registrationYear = registrationYear;
    }

    public String getRegistrationMonth() {
        return registrationMonth;
    }

    public void setRegistrationMonth(String registrationMonth) {
        this.registrationMonth = registrationMonth;
    }

    public Integer getKmDriven() {
        return kmDriven;
    }

    public void setKmDriven(Integer kmDriven) {
        this.kmDriven = kmDriven;
    }

    public String getFuelType() {
        return fuelType;
    }

    public void setFuelType(String fuelType) {
        this.fuelType = fuelType;
    }

    public String getTransmission() {
        return transmission;
    }

    public void setTransmission(String transmission) {
        this.transmission = transmission;
    }

    public Integer getOwnerCount() {
        return ownerCount;
    }

    public void setOwnerCount(Integer ownerCount) {
        this.ownerCount = ownerCount;
    }

    public LocalDate getInsuranceValidityDate() {
        return insuranceValidityDate;
    }

    public void setInsuranceValidityDate(LocalDate insuranceValidityDate) {
        this.insuranceValidityDate = insuranceValidityDate;
    }

    public Boolean getInsuranceAvailable() {
        return insuranceAvailable;
    }

    public void setInsuranceAvailable(Boolean insuranceAvailable) {
        this.insuranceAvailable = insuranceAvailable;
    }

    public String getRto() {
        return rto;
    }

    public void setRto(String rto) {
        this.rto = rto;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public Boolean getHasAlloyWheels() {
        return hasAlloyWheels;
    }

    public void setHasAlloyWheels(Boolean hasAlloyWheels) {
        this.hasAlloyWheels = hasAlloyWheels;
    }

    public String getTyreCondition() {
        return tyreCondition;
    }

    public void setTyreCondition(String tyreCondition) {
        this.tyreCondition = tyreCondition;
    }

    public Boolean getServiceRecordAvailable() {
        return serviceRecordAvailable;
    }

    public void setServiceRecordAvailable(Boolean serviceRecordAvailable) {
        this.serviceRecordAvailable = serviceRecordAvailable;
    }

    public String getVariant() {
        return variant;
    }

    public void setVariant(String variant) {
        this.variant = variant;
    }

    public BigDecimal getLoanAmountMax() {
        return loanAmountMax;
    }

    public void setLoanAmountMax(BigDecimal loanAmountMax) {
        this.loanAmountMax = loanAmountMax;
    }

    public Boolean getFeatured() {
        return featured;
    }

    public void setFeatured(Boolean featured) {
        this.featured = featured;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public List<CarImageGalleryResponse> getImages() {
        return images;
    }

    public void setImages(List<CarImageGalleryResponse> images) {
        this.images = images;
    }

    public List<CarFeatureResponse> getFeatures() {
        return features;
    }

    public void setFeatures(List<CarFeatureResponse> features) {
        this.features = features;
    }
}

