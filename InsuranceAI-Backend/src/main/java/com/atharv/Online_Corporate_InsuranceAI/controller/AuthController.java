package com.atharv.Online_Corporate_InsuranceAI.controller;

import com.atharv.Online_Corporate_InsuranceAI.Dto.JwtResponse;
import com.atharv.Online_Corporate_InsuranceAI.Dto.LoginRequest;
import com.atharv.Online_Corporate_InsuranceAI.Dto.RegisterRequest;
import com.atharv.Online_Corporate_InsuranceAI.security.JwtUtil;
import com.atharv.Online_Corporate_InsuranceAI.service.UserService;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:5173")   // 🔥 Frontend se direct call ke liye
public class AuthController {

    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    public AuthController(UserService userService,
                          AuthenticationManager authenticationManager,
                          JwtUtil jwtUtil) {
        this.userService = userService;
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
    }

    // ============================================================
    //                      REGISTER
    // ============================================================
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody RegisterRequest registerRequest){
        userService.registerUser(registerRequest);
        return ResponseEntity.ok("Registered successfully! Please check your email to verify your account.");
    }

    // ============================================================
    //                      VERIFY EMAIL
    //  Path aligned with SecurityConfig: `/auth/verify-email`
    // ============================================================
    @GetMapping("/verify-email")   // 🔁 pehle /verify tha, ab SecurityConfig se match
    public ResponseEntity<?> verifyEmail(@RequestParam String token) {
        boolean verified = userService.verifyEmail(token);

        if (verified) {
            return ResponseEntity.ok("Email verified successfully! You can now login.");
        }
        return ResponseEntity.badRequest().body("Invalid or expired verification link.");
    }

    // ============================================================
    //                      LOGIN
    // ============================================================
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@Valid @RequestBody LoginRequest request) {

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();

        String token = jwtUtil.generateToken(userDetails);

        List<String> roles = userDetails.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toList());

        // Frontend yahi roles se check karega: ROLE_ADMIN / ROLE_AGENT / ROLE_CUSTOMER
        JwtResponse jwtResponse = new JwtResponse(token, userDetails.getUsername(), roles);
        return ResponseEntity.ok(jwtResponse);
    }

    // ============================================================
    //               SEND FORGOT PASSWORD LINK
    // ============================================================
    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestParam String email) {
        userService.sendPasswordResetLink(email);
        return ResponseEntity.ok("Password reset link sent to your email!");
    }

    // ============================================================
    //                    RESET PASSWORD
    // ============================================================
    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(
            @RequestParam String token,
            @RequestParam String newPassword
    ) {
        boolean success = userService.resetPassword(token, newPassword);
        if (success) {
            return ResponseEntity.ok("Password updated successfully!");
        }
        return ResponseEntity.badRequest().body("Invalid or expired token!");
    }
}
