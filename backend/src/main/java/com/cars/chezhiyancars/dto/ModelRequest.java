package com.cars.chezhiyancars.dto;

import java.util.UUID;

public class ModelRequest {
    private UUID brandId;
    private String name;
    private Boolean isActive;

    // Getters and Setters
    public UUID getBrandId() {
        return brandId;
    }

    public void setBrandId(UUID brandId) {
        this.brandId = brandId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Boolean getIsActive() {
        return isActive;
    }

    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }
}

