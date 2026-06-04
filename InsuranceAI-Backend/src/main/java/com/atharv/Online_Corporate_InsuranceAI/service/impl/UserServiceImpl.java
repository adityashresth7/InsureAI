/*package com.atharv.Online_Corporate_InsuranceAI.service.impl;

import com.atharv.Online_Corporate_InsuranceAI.Dto.RegisterRequest;
import com.atharv.Online_Corporate_InsuranceAI.entity.Role;
import com.atharv.Online_Corporate_InsuranceAI.entity.User;
import com.atharv.Online_Corporate_InsuranceAI.repository.UserRepository;
import com.atharv.Online_Corporate_InsuranceAI.service.UserService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }



    @Override
    public User registerUser(RegisterRequest registerRequest) {
        if(userRepository.existsByUsername(registerRequest.getUsername())){
            throw new RuntimeException("Username already taken!");
        }
        User user = new User();
        user.setUsername(registerRequest.getUsername());
        user.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        user.setRole(registerRequest.getRole() != null ? registerRequest.getRole() : Role.CUSTOMER);
        user.setEmail(registerRequest.getEmail());
        user.setPhone(registerRequest.getPhone());
        user.setAddress(registerRequest.getAddress());

        return userRepository.save(user);
    }

    @Override
    public User findByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found!"));
    }
}*/

package com.atharv.Online_Corporate_InsuranceAI.service.impl;

import com.atharv.Online_Corporate_InsuranceAI.Dto.RegisterRequest;
import com.atharv.Online_Corporate_InsuranceAI.entity.Role;
import com.atharv.Online_Corporate_InsuranceAI.entity.User;
import com.atharv.Online_Corporate_InsuranceAI.repository.UserRepository;
import com.atharv.Online_Corporate_InsuranceAI.service.UserService;

import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JavaMailSender mailSender;


    // ======================================================
    // 🚀 REGISTER USER + SEND VERIFICATION EMAIL
    // ======================================================
    @Override
    public User registerUser(RegisterRequest request) {

        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already taken!");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole() != null ? request.getRole() : Role.CUSTOMER);
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setAddress(request.getAddress());

        // Generate email verification token
        String token = UUID.randomUUID().toString();
        user.setVerificationToken(token);
        user.setVerificationTokenExpiry(LocalDateTime.now().plusMinutes(20));
        user.setEnabled(false);

        User saved = userRepository.save(user);

        sendVerificationEmail(saved);

        return saved;
    }


    // ======================================================
    // 📩 SEND EMAIL VERIFICATION LINK
    // ======================================================
    @Override
    public void sendVerificationEmail(User user) {

        String link = "http://localhost:5173/verify-email?token=" + user.getVerificationToken();

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(user.getEmail());
        message.setSubject("Verify Your Email - InsurEasePro");
        message.setText(
                "Hello " + user.getUsername() + ",\n\n" +
                "Click the link below to verify your email:\n" +
                link + "\n\n" +
                "This link expires in 20 minutes.\n\n" +
                "Regards,\nInsurEasePro Team"
        );

        mailSender.send(message);
    }


    // ======================================================
    // ✅ VERIFY EMAIL
    // ======================================================
    @Override
    public boolean verifyEmail(String token) {

        User user = userRepository.findByVerificationToken(token).orElse(null);

        if (user == null) return false;

        if (user.getVerificationTokenExpiry().isBefore(LocalDateTime.now())) {
            return false;
        }

        user.setEnabled(true);
        user.setVerificationToken(null);
        user.setVerificationTokenExpiry(null);

        userRepository.save(user);
        return true;
    }


    // ======================================================
    // 🔍 FIND USER
    // ======================================================
    @Override
    public User findByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found!"));
    }


    // ======================================================
    // 📤 SEND RESET PASSWORD LINK
    // ======================================================
    /*public void sendPasswordResetLink(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Email not found!"));

        String token = UUID.randomUUID().toString();

        user.setResetToken(token);
        user.setResetTokenExpiry(LocalDateTime.now().plusMinutes(20));
        userRepository.save(user);

        String resetURL = "http://localhost:5173/reset-password?token=" + token;

        SimpleMailMessage mail = new SimpleMailMessage();
        mail.setTo(user.getEmail());
        mail.setSubject("Password Reset Request");
        mail.setText(
                "Hello,\n\nTo reset your password, click the link below:\n" +
                resetURL + "\n\n" +
                "This link expires in 20 minutes.\n\n" +
                "Regards,\nInsurEasePro Team"
        );

        mailSender.send(mail);
    }*/
    @Override
public void sendPasswordResetLink(String email) {

    System.out.println("🔍 Checking email: " + email);

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("Email not found in DB"));

    System.out.println("✅ Email found in DB: " + user.getEmail());

    String token = UUID.randomUUID().toString();
    user.setResetToken(token);
    user.setResetTokenExpiry(LocalDateTime.now().plusMinutes(20));
    userRepository.save(user);

    System.out.println("🔐 Generated token: " + token);

    String resetURL = "http://localhost:5173/reset-password?token=" + token;

    SimpleMailMessage message = new SimpleMailMessage();
    message.setTo(user.getEmail());
    message.setSubject("Reset Your Password - InsurEasePro");
    message.setText(
            "Hello " + user.getUsername() + ",\n\n" +
            "Click below link to reset your password:\n" +
            resetURL +
            "\n\nThis link expires in 20 minutes."
    );

    try {
        mailSender.send(message);
        System.out.println("📤 Email sent to: " + user.getEmail());
    } catch (Exception e) {
        System.out.println("❌ Email sending failed: " + e.getMessage());
    }
}





    // ======================================================
    // 🔐 RESET PASSWORD
    // ======================================================
    @Override
    public boolean resetPassword(String token, String newPassword) {

        User user = userRepository.findByResetToken(token).orElse(null);

        if (user == null) return false;

        if (user.getResetTokenExpiry().isBefore(LocalDateTime.now())) {
            return false;
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        user.setResetToken(null);
        user.setResetTokenExpiry(null);

        userRepository.save(user);
        return true;
    }
}

