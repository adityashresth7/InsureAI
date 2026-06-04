package com.atharv.Online_Corporate_InsuranceAI.service;

import com.atharv.Online_Corporate_InsuranceAI.Dto.TysonGeminiResult;
import com.atharv.Online_Corporate_InsuranceAI.Dto.TysonIntent;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.google.genai.Client;
import com.google.genai.types.Content;
import com.google.genai.types.GenerateContentResponse;
import com.google.genai.types.Part;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

@Service
public class GeminiTysonService {

    @Value("${gemini.api.key}")
    private String geminiApiKey;

    @Value("${gemini.tyson.model}")
    private String model;

    private final ObjectMapper objectMapper = new ObjectMapper();

    /**
     * Frontend sends plain text (already STT'ed).
     * Gemini only needs to classify intent + parameters.
     */
    public TysonGeminiResult classifyText(String userText) {
        try {
            if (userText == null || userText.isBlank()) {
                return buildUnknownResult("Empty text from frontend");
            }

            String prompt = buildTextPrompt();

            Client client = Client.builder().apiKey(geminiApiKey).build();

            Content content = Content.fromParts(
                    Part.fromText(prompt),
                    Part.fromText("User query: " + userText)
            );

            GenerateContentResponse response =
                    client.models.generateContent(model, content, null);

            String raw = response.text();
            System.out.println("[GEMINI RAW - TEXT] " + raw);

            TysonGeminiResult result = parseGeminiText(raw);

            // Fallback: if model didn't set transcript, use original text
            if (result.getTranscript() == null || result.getTranscript().isBlank()) {
                result.setTranscript(userText);
            }

            return result;

        } catch (Exception e) {
            e.printStackTrace();
            return buildUnknownResult("Gemini text error: " + e.getMessage());
        }
    }

    // ---------------------------------------------------------------------
    // PROMPT
    // ---------------------------------------------------------------------

    private String buildTextPrompt() {
        return
            "You are Tyson, an AI assistant for an insurance platform.\n" +
            "The user query is already provided as plain text.\n" +
            "\n" +
            "Your job:\n" +
            "1) Use the given text as the 'transcript' field.\n" +
            "2) Decide the best intent from this fixed list:\n" +
            "   - SHOW_AVAILABLE_AGENTS\n" +
            "   - SHOW_POLICY_DETAILS\n" +
            "   - UPDATE_CUSTOMER_INFO\n" +
            "   - BOOK_APPOINTMENT\n" +
            "   - VIEW_APPOINTMENTS\n" +
            "   - CANCEL_APPOINTMENT\n" +   // 👈 added
            "   - FAQ\n" +
            "   - UNKNOWN\n" +
            "3) Extract parameters depending on intent, e.g.:\n" +
            "   - SHOW_AVAILABLE_AGENTS: specialization, location\n" +
            "   - SHOW_POLICY_DETAILS: policyType, onlyActive (boolean)\n" +
            "   - UPDATE_CUSTOMER_INFO: field (address/phone/email), value\n" +
            "   - BOOK_APPOINTMENT: preferredDateTime (ISO-8601), purpose, agentName, specialization\n" +
            "   - VIEW_APPOINTMENTS: range (UPCOMING/TODAY/ALL)\n" +
            "   - CANCEL_APPOINTMENT: appointmentId (number)\n" +
            "   - FAQ: topic\n" +
            "4) Return STRICT JSON ONLY, no extra text, in this format:\n" +
            "{\n" +
            "  \"transcript\": \"Show me my active health policy\",\n" +
            "  \"intent\": \"SHOW_POLICY_DETAILS\",\n" +
            "  \"parameters\": {\n" +
            "    \"policyType\": \"health\",\n" +
            "    \"onlyActive\": true\n" +
            "  }\n" +
            "}\n" +
            "Do NOT wrap the JSON in markdown code fences like ``` or ```json.\n";
    }

    // ---------------------------------------------------------------------
    // PARSING + HELPERS
    // ---------------------------------------------------------------------

    private TysonGeminiResult parseGeminiText(String raw) {
        try {
            if (raw == null || raw.isBlank()) return buildUnknownResult("Empty response");

            String jsonText = raw.trim();
            if (jsonText.startsWith("```")) {
                jsonText = jsonText.replace("```json", "")
                                   .replace("```", "")
                                   .trim();
            }

            JsonNode obj = objectMapper.readTree(jsonText);

            TysonGeminiResult res = new TysonGeminiResult();
            res.setTranscript(obj.path("transcript").asText(""));
            res.setIntent(parseIntent(obj.path("intent").asText("UNKNOWN")));
            res.setParameters(parseParams(obj.path("parameters")));

            return res;

        } catch (Exception e) {
            return buildUnknownResult("Parse error: " + e.getMessage());
        }
    }

    private TysonIntent parseIntent(String val) {
        if (val == null) {
            return TysonIntent.UNKNOWN;
        }

        String normalized = val.trim().toUpperCase();

        try {
            return TysonIntent.valueOf(normalized);
        } catch (Exception e) {
            System.out.println("[GEMINI] Unrecognized intent from model: " + val);
            return TysonIntent.UNKNOWN;
        }
    }

    private Map<String, Object> parseParams(JsonNode node) {
        Map<String, Object> m = new HashMap<>();
        if (node != null && node.isObject()) {
            node.fields().forEachRemaining(e -> {
                JsonNode v = e.getValue();
                if (v.isBoolean()) m.put(e.getKey(), v.asBoolean());
                else if (v.isNumber()) m.put(e.getKey(), v.numberValue());
                else m.put(e.getKey(), v.asText());
            });
        }
        return m;
    }

    private TysonGeminiResult buildUnknownResult(String reason) {
        TysonGeminiResult r = new TysonGeminiResult();
        r.setTranscript("");
        r.setIntent(TysonIntent.UNKNOWN);
        r.setParameters(Collections.singletonMap("error", reason));
        return r;
    }
}
