package com.cars.chezhiyancars.repository;

import com.cars.chezhiyancars.entity.Brand;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface BrandRepository extends JpaRepository<Brand, UUID> {
    List<Brand> findByIsActiveTrueAndIsArchivedFalseOrderByNameAsc();
    
    // Method to find by ID excluding archived
    default java.util.Optional<Brand> findByIdAndIsArchivedFalse(UUID id) {
        return findById(id).filter(brand -> !brand.getIsArchived());
    }
}

