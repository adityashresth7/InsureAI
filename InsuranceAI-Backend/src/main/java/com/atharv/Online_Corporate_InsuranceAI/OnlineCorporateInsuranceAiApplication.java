package com.atharv.Online_Corporate_InsuranceAI;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableScheduling
@EnableAsync   

public class OnlineCorporateInsuranceAiApplication {

    public static void main(String[] args) {
        SpringApplication.run(OnlineCorporateInsuranceAiApplication.class, args);
    }

}
