package com.cars.chezhiyancars.interceptor;

import com.cars.chezhiyancars.repository.CompanyRepository;
import com.cars.chezhiyancars.repository.UserRepository;
import com.cars.chezhiyancars.security.SecurityContextUtil;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import java.util.UUID;

@Component
public class CompanyStatusInterceptor implements HandlerInterceptor {

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        // Skip check for authentication endpoints
        String requestPath = request.getRequestURI();
        if (requestPath.startsWith("/api/auth/") || requestPath.startsWith("/api/files/")) {
            return true;
        }

        // Get company ID from JWT token or authenticated user
        String email = SecurityContextUtil.getCurrentUserEmail();
        if (email == null) {
            // If not authenticated, let Spring Security handle it
            return true;
        }

        // Get user to find company ID
        UUID companyId = userRepository.findByEmailAndIsArchivedFalse(email)
                .map(user -> user.getCompanyId())
                .orElse(null);

        if (companyId == null) {
            // User doesn't have a company, let the request proceed (other validations will handle it)
            return true;
        }

        // Check if company exists, is active, and not archived
        boolean isCompanyActive = companyRepository.existsByIdAndIsActiveTrueAndIsArchivedFalse(companyId);
        
        if (!isCompanyActive) {
            // Check if company exists but is inactive or archived
            boolean companyExists = companyRepository.findById(companyId).isPresent();
            String errorMessage = companyExists 
                ? "Company is inactive" 
                : "Company not found";
            
            response.setStatus(HttpServletResponse.SC_FORBIDDEN);
            response.setContentType("application/json");
            response.setCharacterEncoding("UTF-8");
            response.getWriter().write(String.format("{\"success\":false,\"message\":\"%s\",\"data\":null}", errorMessage));
            return false;
        }

        return true;
    }
}

