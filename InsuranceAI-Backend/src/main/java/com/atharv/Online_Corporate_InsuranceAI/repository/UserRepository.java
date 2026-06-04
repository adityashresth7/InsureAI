/*package com.atharv.Online_Corporate_InsuranceAI.repository;

import com.atharv.Online_Corporate_InsuranceAI.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByUsername(String username);

    boolean existsByUsername(String username);

    // 🔥 Added for Email Verification
    Optional<User> findByEmail(String email);

    // 🔥 Find user by verification token
    Optional<User> findByVerificationToken(String token);
   // Optional<User> findByEmail(String email);
//Optional<User> findByVerificationToken(String token);
Optional<User> findByResetToken(String token);

}*/

package com.atharv.Online_Corporate_InsuranceAI.repository;

import com.atharv.Online_Corporate_InsuranceAI.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByUsername(String username);

    boolean existsByUsername(String username);

    // Email search
    Optional<User> findByEmail(String email);

    // Verify email token
    Optional<User> findByVerificationToken(String token);

    // Reset password token
    Optional<User> findByResetToken(String token);

}

