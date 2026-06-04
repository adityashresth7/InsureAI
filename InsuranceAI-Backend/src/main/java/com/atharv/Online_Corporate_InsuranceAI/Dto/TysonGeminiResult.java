package com.atharv.Online_Corporate_InsuranceAI.Dto;

import java.util.Map;

public class TysonGeminiResult {

    private String transcript;
    private TysonIntent intent;
    private Map<String, Object> parameters;

    public String getTranscript() {
        return transcript;
    }

    public TysonIntent getIntent() {
        return intent;
    }

    public Map<String, Object> getParameters() {
        return parameters;
    }

    public void setTranscript(String transcript) {
        this.transcript = transcript;
    }

    public void setIntent(TysonIntent intent) {
        this.intent = intent;
    }

    public void setParameters(Map<String, Object> parameters) {
        this.parameters = parameters;
    }
}
