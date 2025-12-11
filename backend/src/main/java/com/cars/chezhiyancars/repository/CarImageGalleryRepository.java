package com.cars.chezhiyancars.repository;

import com.cars.chezhiyancars.entity.CarImageGallery;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface CarImageGalleryRepository extends JpaRepository<CarImageGallery, UUID> {
    List<CarImageGallery> findByCarId(UUID carId);
    List<CarImageGallery> findByCarIdOrderByDisplayOrderAsc(UUID carId);
    void deleteByCarId(UUID carId);
}

