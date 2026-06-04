package com.atharv.Online_Corporate_InsuranceAI.controller;

import com.atharv.Online_Corporate_InsuranceAI.Dto.TysonGeminiResult;
import com.atharv.Online_Corporate_InsuranceAI.Dto.TysonIntent;
import com.atharv.Online_Corporate_InsuranceAI.Dto.TysonResponse;
import com.atharv.Online_Corporate_InsuranceAI.Dto.TysonUIType;
import com.atharv.Online_Corporate_InsuranceAI.entity.User;
import com.atharv.Online_Corporate_InsuranceAI.repository.UserRepository;
import com.atharv.Online_Corporate_InsuranceAI.service.GeminiTysonService;
import com.atharv.Online_Corporate_InsuranceAI.service.TysonService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/tyson")
public class TysonController {

    private final GeminiTysonService geminiTysonService;
    private final TysonService tysonService;
    private final UserRepository userRepository;

    public TysonController(GeminiTysonService geminiTysonService,
                           TysonService tysonService,
                           UserRepository userRepository) {
        this.geminiTysonService = geminiTysonService;
        this.tysonService = tysonService;
        this.userRepository = userRepository;
    }

    // ---------------- COMMON HELPER ----------------

    private User getAuthenticatedUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String principalName = auth.getName();   // usually username

        return userRepository.findByUsername(principalName)
                .orElseThrow(() -> new RuntimeException("User not found for principal: " + principalName));
    }

    /**
     * Endpoint for Tyson text queries.
     *
     * Frontend (current React flow):
     *  POST /tyson/text
     *  Headers: Authorization: Bearer <JWT>
     *  Body (application/json): { "text": "show available agents" }
     */
    @PostMapping("/text")
    public ResponseEntity<TysonResponse<?>> handleText(@RequestBody Map<String, String> body) {

        // 1. Get logged-in user (any authenticated role allowed by SecurityConfig)
        User user = getAuthenticatedUser();
        Long userId = user.getId();

        // 2. Extract text from request
        String text = body.get("text");
        if (text == null || text.trim().isEmpty()) {
            TysonResponse<Object> errorResponse = new TysonResponse<>();
            errorResponse.setIntent(TysonIntent.UNKNOWN);
            errorResponse.setUiType(TysonUIType.CHAT_MESSAGE);
            errorResponse.setText("I didn't receive any text. Please say or type your query again.");
            errorResponse.setData(null);

            return ResponseEntity.badRequest().body(errorResponse);
        }

        // 3. Let Gemini classify the text into intent + parameters
        TysonGeminiResult geminiResult = geminiTysonService.classifyText(text);

        // 4. Reuse the same service method that handles all Tyson flows
        TysonResponse<?> tysonResponse = tysonService.handleVoiceQuery(userId, geminiResult);

        return ResponseEntity.ok(tysonResponse);
    }
}
