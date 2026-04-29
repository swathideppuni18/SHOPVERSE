package com.salessavvy.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SearchSuggestionResponse {
    private String suggestion;
    private String type; // "product", "category", "search"
    private Integer relevanceScore; // 0-100
}
