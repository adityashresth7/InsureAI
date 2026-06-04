package com.atharv.Online_Corporate_InsuranceAI.Dto;

public class TysonResponse<T> {

    private String text;          // Message Tyson will show
    private TysonIntent intent;   // Classified intent
    private TysonUIType uiType;   // Which UI to render (card/chat/etc.)
    private T data;               // Actual payload (agents, policy, appointments...)

    public String getText() {
        return text;
    }

    public TysonIntent getIntent() {
        return intent;
    }

    public TysonUIType getUiType() {
        return uiType;
    }

    public T getData() {
        return data;
    }

    public void setText(String text) {
        this.text = text;
    }

    public void setIntent(TysonIntent intent) {
        this.intent = intent;
    }

    public void setUiType(TysonUIType uiType) {
        this.uiType = uiType;
    }

    public void setData(T data) {
        this.data = data;
    }
}
