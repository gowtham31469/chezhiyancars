package com.cars.chezhiyancars.repository;

import com.cars.chezhiyancars.entity.Model;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ModelRepository extends JpaRepository<Model, UUID> {
    List<Model> findByBrandIdAndIsActiveTrueAndIsArchivedFalseOrderByNameAsc(UUID brandId);
    List<Model> findByIsActiveTrueAndIsArchivedFalseOrderByNameAsc();
    
    // Method to find by ID excluding archived
    default java.util.Optional<Model> findByIdAndIsArchivedFalse(UUID id) {
        return findById(id).filter(model -> !model.getIsArchived());
    }
}

