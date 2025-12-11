package com.cars.chezhiyancars.controller;

import com.cars.chezhiyancars.dto.ApiResponse;
import com.cars.chezhiyancars.dto.LoginRequest;
import com.cars.chezhiyancars.dto.LogoutRequest;
import com.cars.chezhiyancars.dto.RefreshTokenRequest;
import com.cars.chezhiyancars.dto.TokenResponse;
import com.cars.chezhiyancars.service.AuthenticationService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthenticationController {

    @Autowired
    private AuthenticationService authenticationService;

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<TokenResponse>> login(@RequestBody LoginRequest loginRequest) {
        try {
            TokenResponse response = authenticationService.login(loginRequest);
            return ResponseEntity.ok(ApiResponse.success("Login successful", response));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping("/refresh")
    public ResponseEntity<ApiResponse<TokenResponse>> refreshToken(@RequestBody RefreshTokenRequest refreshTokenRequest) {
        try {
            TokenResponse response = authenticationService.refreshToken(refreshTokenRequest.getRefreshToken());
            return ResponseEntity.ok(ApiResponse.success("Token refreshed successfully", response));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<Void>> logout(
            @RequestBody(required = false) LogoutRequest logoutRequest,
            HttpServletRequest request) {
        try {
            // Extract access token from Authorization header
            String accessToken = null;
            String authHeader = request.getHeader("Authorization");
            if (authHeader != null && authHeader.startsWith("Bearer ")) {
                accessToken = authHeader.substring(7);
            }

            // Get refresh token from request body
            String refreshToken = logoutRequest != null ? logoutRequest.getRefreshToken() : null;

            authenticationService.logout(accessToken, refreshToken);
            return ResponseEntity.ok(ApiResponse.success("Logout successful", null));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}

