package com.cars.chezhiyancars.repository;

import com.cars.chezhiyancars.entity.Car;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface CarRepository extends JpaRepository<Car, UUID> {
    List<Car> findByCompanyIdAndIsArchivedFalse(UUID companyId);
    List<Car> findByCompanyIdAndFeaturedAndIsArchivedFalse(UUID companyId, Boolean featured);
    Page<Car> findByCompanyIdAndIsArchivedFalse(UUID companyId, Pageable pageable);
    
    // Method to find by ID excluding archived
    default Optional<Car> findByIdAndIsArchivedFalse(UUID id) {
        return findById(id).filter(car -> !car.getIsArchived());
    }
}

