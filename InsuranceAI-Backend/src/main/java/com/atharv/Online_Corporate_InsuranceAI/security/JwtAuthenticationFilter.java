package com.atharv.Online_Corporate_InsuranceAI.security;

import com.atharv.Online_Corporate_InsuranceAI.service.CustomUserDetailsService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private CustomUserDetailsService userDetailsService;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {

        System.out.println("\n--- [JWT FILTER STARTED] ---");
        System.out.println("Request URI: " + request.getRequestURI());

        final String authHeader = request.getHeader("Authorization");
        String username = null;
        String token = null;

        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            token = authHeader.substring(7);
            System.out.println("1. Bearer token found: " + token);
            try {
                username = jwtUtil.extractUsername(token);
                System.out.println("2. Username extracted from token: " + username);
            } catch (Exception e) {
                System.out.println("! ERROR: Invalid JWT token: " + e.getMessage());
            }
        } else {
            System.out.println("! No Bearer token found in Authorization header.");
        }

        if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            System.out.println("3. SecurityContext is empty, proceeding with validation.");
            UserDetails userDetails = userDetailsService.loadUserByUsername(username);

            if (jwtUtil.validateToken(token, userDetails.getUsername())) {
                System.out.println("5. Token is VALID for user: " + userDetails.getUsername());

                UsernamePasswordAuthenticationToken authToken =
                        new UsernamePasswordAuthenticationToken(
                                userDetails,
                                null,
                                userDetails.getAuthorities()
                        );

                System.out.println("6. User authorities found: " + userDetails.getAuthorities());

                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(authToken);
                System.out.println("7. SUCCESS: User authentication set in SecurityContext.");

            } else {
                System.out.println("! ERROR: Token validation failed.");
            }
        } else {
            if (username == null) {
                System.out.println("3. No username, cannot proceed.");
            } else {
                System.out.println("3. SecurityContext already has authentication, skipping.");
            }
        }

        System.out.println("--- [JWT FILTER FINISHED] ---\n");
        filterChain.doFilter(request, response);
    }
}