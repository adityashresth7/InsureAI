package com.atharv.Online_Corporate_InsuranceAI.Dto;


import com.atharv.Online_Corporate_InsuranceAI.entity.Role;
import lombok.Data;

@Data
public class RegisterRequest {

    private String username;
    private String password;
    private Role role;  // ADMIN, AGENT, CUSTOMER
    private String email;
    private String phone;
    private String address;

}
