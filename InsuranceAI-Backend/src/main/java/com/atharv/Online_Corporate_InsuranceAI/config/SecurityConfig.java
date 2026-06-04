package com.atharv.Online_Corporate_InsuranceAI.config;

import com.atharv.Online_Corporate_InsuranceAI.security.JwtAuthenticationFilter;
import com.atharv.Online_Corporate_InsuranceAI.service.CustomUserDetailsService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;
    private final CustomUserDetailsService userDetailsService;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthFilter, CustomUserDetailsService userDetailsService) {
        this.jwtAuthFilter = jwtAuthFilter;
        this.userDetailsService = userDetailsService;
    }

    // ---------------- PASSWORD ENCODER ----------------
    @Bean
    public BCryptPasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // ---------------- AUTH MANAGER ----------------
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    // ---------------- DAO PROVIDER ----------------
    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(userDetailsService);
        provider.setPasswordEncoder(passwordEncoder());
        return provider;
    }

    // ---------------- SECURITY FILTER CHAIN ----------------
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
                .csrf(AbstractHttpConfigurer::disable)
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .authorizeHttpRequests(auth -> auth

                        // ---------------- PUBLIC AUTH ENDPOINTS ----------------
                        .requestMatchers("/auth/register").permitAll()
                        .requestMatchers("/auth/login").permitAll()
                        .requestMatchers("/auth/forgot-password").permitAll()
                        .requestMatchers("/auth/reset-password").permitAll()
                        .requestMatchers("/auth/verify-email").permitAll()
                        .requestMatchers("/auth/resend-verification").permitAll()

                        // ---------------- ADMIN ROUTES (ADMIN DASHBOARD, POLICY CUSTOMER DETAILS, USER DELETE, etc.) ----------------
                        .requestMatchers("/admin/**").hasRole("ADMIN")

                        // ---------------- AGENT ROUTES ----------------
                        .requestMatchers(HttpMethod.POST, "/agent/add").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/agent/availability").hasAnyRole("AGENT", "ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/agent/appointments/**").hasAnyRole("AGENT", "ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/agent/**").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.GET, "/agent/all").hasAnyRole("ADMIN", "CUSTOMER")
                        .requestMatchers("/agent/**").hasAnyRole("AGENT", "ADMIN")

                        // ---------------- CUSTOMER ROUTES ----------------
                        .requestMatchers("/customer/**").hasRole("CUSTOMER")

                        // ---------------- APPOINTMENTS ----------------
                        .requestMatchers("/appointments/book").hasRole("CUSTOMER")
                        .requestMatchers("/appointments/my").hasRole("CUSTOMER")
                        .requestMatchers("/appointments/**").hasAnyRole("ADMIN", "AGENT", "CUSTOMER")
                        .requestMatchers("/appointments/agent/**").hasAnyRole("AGENT", "ADMIN")
                        .requestMatchers("/appointments/cancel/**").hasAnyRole("CUSTOMER", "ADMIN")

                        // ---------------- POLICY ROUTES (PUBLIC LISTING) ----------------
                        .requestMatchers(HttpMethod.GET, "/policies/**").permitAll()
                        .requestMatchers(HttpMethod.POST, "/policies/**").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/policies/**").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/policies/**").hasRole("ADMIN")

                        // ---------------- USER POLICIES ----------------
                        .requestMatchers("/user-policies/**")
                        .hasAnyRole("CUSTOMER", "ADMIN", "AGENT")

                        // ---------------- OTHER ----------------
                        .anyRequest().authenticated()
                )
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )
                .authenticationProvider(authenticationProvider())
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    // ---------------- CORS ----------------
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of(
                "http://localhost:5173",
                "http://localhost:3000",
                "http://localhost:5175"
        ));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        return source;
    }
}
