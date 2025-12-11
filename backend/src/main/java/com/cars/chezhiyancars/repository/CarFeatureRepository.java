package com.cars.chezhiyancars.repository;

import com.cars.chezhiyancars.entity.CarFeature;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface CarFeatureRepository extends JpaRepository<CarFeature, UUID> {
    List<CarFeature> findByCarId(UUID carId);
    List<CarFeature> findByCarIdOrderByDisplayOrderAsc(UUID carId);
    void deleteByCarId(UUID carId);
}

