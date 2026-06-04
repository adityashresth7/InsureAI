package com.atharv.Online_Corporate_InsuranceAI.Dto;

import lombok.Data;

import java.util.List;

@Data
// No longer needs @AllArgsConstructor as we will set fields manually
public class JwtResponse {
    private String token;
    private String tokenType = "Bearer";
    private String username;
    private List<String> roles;

    public JwtResponse(String token, String username, List<String> roles) {
        this.token = token;
        this.username = username;
        this.roles = roles;
    }
}