/*package com.atharv.Online_Corporate_InsuranceAI.entity;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;
    @Column(name = "verification_token")
private String verificationToken;

@Column(name = "enabled")
private boolean enabled = false;

    private String email;
    private String phone;
    private String address;
    @Column(name = "reset_token")
private String resetToken;

@Column(name = "reset_token_expiry")
private LocalDateTime resetTokenExpiry;

}*/


package com.atharv.Online_Corporate_InsuranceAI.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String username;

    private String password;

    @Enumerated(EnumType.STRING)
    private Role role;

    private String email;
    private String phone;
    private String address;

    // ---------------------------------------------------------
    // EMAIL VERIFICATION
    // ---------------------------------------------------------
    private Boolean enabled = false;  // account not active until email verified

    @Column(unique = true)
    private String verificationToken;

    private LocalDateTime verificationTokenExpiry;

    // ---------------------------------------------------------
    // PASSWORD RESET
    // ---------------------------------------------------------
    @Column(name = "reset_token")
private String resetToken;

@Column(name = "reset_token_expiry")
private LocalDateTime resetTokenExpiry;

}

