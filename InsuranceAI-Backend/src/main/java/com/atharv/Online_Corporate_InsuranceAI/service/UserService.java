/*package com.atharv.Online_Corporate_InsuranceAI.service;

import com.atharv.Online_Corporate_InsuranceAI.Dto.RegisterRequest;
import com.atharv.Online_Corporate_InsuranceAI.entity.User;

public interface UserService {
    User registerUser(RegisterRequest registerRequest);
    User findByUsername(String username);
}*/
package com.atharv.Online_Corporate_InsuranceAI.service;

import com.atharv.Online_Corporate_InsuranceAI.Dto.RegisterRequest;
import com.atharv.Online_Corporate_InsuranceAI.entity.User;

public interface UserService {

    // REGISTER
    User registerUser(RegisterRequest registerRequest);

    // FIND USER
    User findByUsername(String username);

    // EMAIL VERIFICATION
    void sendVerificationEmail(User user);
    boolean verifyEmail(String token);

    // FORGOT PASSWORD
    void sendPasswordResetLink(String email);

    // RESET PASSWORD
    boolean resetPassword(String token, String newPassword);
}

