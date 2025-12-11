package com.cars.chezhiyancars.repository;

import com.cars.chezhiyancars.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {
    Optional<User> findByEmailAndIsArchivedFalse(String email);
    boolean existsByEmailAndIsArchivedFalse(String email);
    
    // Keep old methods for backward compatibility but add archived check
    default Optional<User> findByEmail(String email) {
        return findByEmailAndIsArchivedFalse(email);
    }
    
    default boolean existsByEmail(String email) {
        return existsByEmailAndIsArchivedFalse(email);
    }
}

