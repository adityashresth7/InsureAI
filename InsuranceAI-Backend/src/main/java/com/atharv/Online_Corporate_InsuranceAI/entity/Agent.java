package com.atharv.Online_Corporate_InsuranceAI.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "agents")
public class Agent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String specialization;

    private String availability;

    private String location;

    @Column(unique = true)
    private String username;

    // ✅ NEW EMAIL COLUMN
    @Column(unique = true)
    private String email;
}
