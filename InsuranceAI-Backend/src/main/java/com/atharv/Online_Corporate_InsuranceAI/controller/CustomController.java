package com.atharv.Online_Corporate_InsuranceAI.controller;

import com.atharv.Online_Corporate_InsuranceAI.entity.Agent;
import com.atharv.Online_Corporate_InsuranceAI.repository.AgentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/customer")
@RequiredArgsConstructor
public class CustomController {

    private final AgentRepository agentRepository;

    @GetMapping("/choose-agent/{agentId}")
    public ResponseEntity<String> previewAgent(@PathVariable Long agentId,
                                               Authentication authentication) {
        String username = authentication.getName(); // logged in customer

        Agent agent = agentRepository.findById(agentId)
                .orElseThrow(() -> new RuntimeException("Agent not found"));

        return ResponseEntity.ok("Hi " + username + ", you selected agent: " + agent.getName() + " for booking.");
    }
}
