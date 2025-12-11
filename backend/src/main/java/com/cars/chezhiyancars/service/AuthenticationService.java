package com.cars.chezhiyancars.service;

import com.cars.chezhiyancars.dto.LoginRequest;
import com.cars.chezhiyancars.dto.TokenResponse;
import com.cars.chezhiyancars.entity.TokenBlacklist;
import com.cars.chezhiyancars.entity.User;
import com.cars.chezhiyancars.repository.TokenBlacklistRepository;
import com.cars.chezhiyancars.repository.UserRepository;
import com.cars.chezhiyancars.security.JwtTokenUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Date;
import java.util.Optional;

@Service
public class AuthenticationService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtTokenUtil jwtTokenUtil;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private TokenBlacklistRepository tokenBlacklistRepository;

    public TokenResponse login(LoginRequest loginRequest) {
        Optional<User> userOptional = userRepository.findByEmailAndIsArchivedFalse(loginRequest.getEmail());

        if (userOptional.isEmpty()) {
            throw new RuntimeException("Invalid email or password");
        }

        User user = userOptional.get();

        if (!user.getIsActive()) {
            throw new RuntimeException("User account is inactive");
        }

        if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        // Update last login
        user.setLastLogin(LocalDateTime.now());
        userRepository.save(user);

        // Generate tokens
        String companyIdStr = user.getCompanyId() != null ? user.getCompanyId().toString() : null;
        String accessToken = jwtTokenUtil.generateAccessToken(
                user.getEmail(),
                companyIdStr,
                user.getRole()
        );

        String refreshToken = jwtTokenUtil.generateRefreshToken(
                user.getEmail(),
                companyIdStr,
                user.getRole()
        );

        return new TokenResponse(accessToken, refreshToken);
    }

    public TokenResponse refreshToken(String refreshToken) {
        // Check if refresh token is blacklisted
        if (tokenBlacklistRepository.existsByToken(refreshToken)) {
            throw new RuntimeException("Refresh token has been revoked");
        }

        if (!jwtTokenUtil.isRefreshToken(refreshToken)) {
            throw new RuntimeException("Invalid refresh token");
        }

        String email = jwtTokenUtil.getEmailFromToken(refreshToken);
        Optional<User> userOptional = userRepository.findByEmailAndIsArchivedFalse(email);

        if (userOptional.isEmpty() || !userOptional.get().getIsActive()) {
            throw new RuntimeException("Invalid refresh token");
        }

        User user = userOptional.get();

        // Validate refresh token
        if (!jwtTokenUtil.validateToken(refreshToken, email)) {
            throw new RuntimeException("Refresh token expired or invalid");
        }

        // Generate new tokens
        String companyIdStr = user.getCompanyId() != null ? user.getCompanyId().toString() : null;
        String newAccessToken = jwtTokenUtil.generateAccessToken(
                user.getEmail(),
                companyIdStr,
                user.getRole()
        );

        String newRefreshToken = jwtTokenUtil.generateRefreshToken(
                user.getEmail(),
                companyIdStr,
                user.getRole()
        );

        return new TokenResponse(newAccessToken, newRefreshToken);
    }

    @Transactional
    public void logout(String accessToken, String refreshToken) {
        // Blacklist access token
        if (accessToken != null && !accessToken.isEmpty()) {
            Date expirationDate = jwtTokenUtil.getExpirationDateFromToken(accessToken);
            LocalDateTime expiresAt = Instant.ofEpochMilli(expirationDate.getTime())
                    .atZone(ZoneId.systemDefault())
                    .toLocalDateTime();
            
            TokenBlacklist accessTokenBlacklist = new TokenBlacklist();
            accessTokenBlacklist.setToken(accessToken);
            accessTokenBlacklist.setTokenType("ACCESS");
            accessTokenBlacklist.setExpiresAt(expiresAt);
            tokenBlacklistRepository.save(accessTokenBlacklist);
        }

        // Blacklist refresh token
        if (refreshToken != null && !refreshToken.isEmpty()) {
            Date expirationDate = jwtTokenUtil.getExpirationDateFromToken(refreshToken);
            LocalDateTime expiresAt = Instant.ofEpochMilli(expirationDate.getTime())
                    .atZone(ZoneId.systemDefault())
                    .toLocalDateTime();
            
            TokenBlacklist refreshTokenBlacklist = new TokenBlacklist();
            refreshTokenBlacklist.setToken(refreshToken);
            refreshTokenBlacklist.setTokenType("REFRESH");
            refreshTokenBlacklist.setExpiresAt(expiresAt);
            tokenBlacklistRepository.save(refreshTokenBlacklist);
        }
    }
}

