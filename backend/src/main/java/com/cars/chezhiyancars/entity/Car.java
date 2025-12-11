package com.cars.chezhiyancars.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "car")
public class Car {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "company_id", nullable = false)
    private UUID companyId;

    @Column(name = "manufacturing_year", nullable = false)
    private Integer manufacturingYear;

    @Column(name = "manufacturing_month", length = 20)
    private String manufacturingMonth;

    @Column(name = "registration_year")
    private Integer registrationYear;

    @Column(name = "registration_month", length = 20)
    private String registrationMonth;

    @Column(name = "km_driven", nullable = false)
    private Integer kmDriven;

    @Column(name = "fuel_type", nullable = false, length = 20)
    private String fuelType;

    @Column(nullable = false, length = 20)
    private String transmission;

    @Column(name = "owner_count", nullable = false)
    private Integer ownerCount = 1;

    @Column(name = "insurance_validity_date")
    private LocalDate insuranceValidityDate;

    @Column(name = "insurance_available", nullable = false)
    private Boolean insuranceAvailable = false;

    @Column(length = 20)
    private String rto;

    @Column(nullable = false, length = 100)
    private String location;

    @Column(name = "has_alloy_wheels")
    private Boolean hasAlloyWheels = false;

    @Column(name = "tyre_condition", length = 20)
    private String tyreCondition;

    @Column(name = "service_record_available")
    private Boolean serviceRecordAvailable = false;

    @Column(length = 20)
    private String variant;

    @Column(name = "loan_amount_max", precision = 15, scale = 2)
    private BigDecimal loanAmountMax;

    @Column(nullable = false)
    private Boolean featured = false;

    @Column(name = "is_archived", nullable = false)
    private Boolean isArchived = false;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal price;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "carId", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<CarImageGallery> images;

    @OneToMany(mappedBy = "carId", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<CarFeature> features;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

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

    public Boolean getIsArchived() {
        return isArchived;
    }

    public void setIsArchived(Boolean isArchived) {
        this.isArchived = isArchived;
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

    public List<CarImageGallery> getImages() {
        return images;
    }

    public void setImages(List<CarImageGallery> images) {
        this.images = images;
    }

    public List<CarFeature> getFeatures() {
        return features;
    }

    public void setFeatures(List<CarFeature> features) {
        this.features = features;
    }
}

