package com.atharv.Online_Corporate_InsuranceAI.controller;

import com.atharv.Online_Corporate_InsuranceAI.entity.UserPolicy;
import com.atharv.Online_Corporate_InsuranceAI.service.UserPolicyService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/user-policies")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class UserPolicyController {

    private final UserPolicyService userPolicyService;

    /**
     * ✅ Step 1: Buy a new policy (starts as PENDING)
     */
    @PostMapping("/buy/{policyId}")
    public ResponseEntity<?> buyPolicy(
            @PathVariable Long policyId,
            @RequestParam Long agentId,
            Authentication auth
    ) {
        String username = auth.getName();
        UserPolicy userPolicy = userPolicyService.buyPolicy(username, policyId, agentId);
        return ResponseEntity.ok(Map.of(
                "message", "Policy requested successfully — awaiting agent confirmation",
                "policy", userPolicy
        ));
    }


    /**
     * ✅ Step 2: Fetch all policies bought by current logged-in user
     */
    @GetMapping("/my")
    public ResponseEntity<?> getMyPolicies(Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(userPolicyService.getPoliciesForUser(username));
    }
}
