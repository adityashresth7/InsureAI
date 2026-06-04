package com.atharv.Online_Corporate_InsuranceAI.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    private User user;

    private String title;
    private String message;
    private LocalDateTime createdAt;
    private boolean readFlag = false;

    // getters + setters
}
