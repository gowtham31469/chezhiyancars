package com.cars.chezhiyancars.repository;

import com.cars.chezhiyancars.entity.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface CompanyRepository extends JpaRepository<Company, UUID> {
    Optional<Company> findByIdAndIsArchivedFalse(UUID id);
    boolean existsByIdAndIsActiveTrueAndIsArchivedFalse(UUID id);
}

