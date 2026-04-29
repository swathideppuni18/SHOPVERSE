package com.salessavvy.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SentimentAnalysisResponse {
    private String sentiment; // "POSITIVE", "NEGATIVE", "NEUTRAL"
    private Double confidence; // 0.0 to 1.0
    private Integer positiveKeywords;
    private Integer negativeKeywords;
    private String explanation;
}
