package com.salessavvy.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RecommendationResponse {
    private Long productId;
    private String productName;
    private String category;
    private java.math.BigDecimal price;
    private String imageUrl;
    private String reason; // "Customers also bought", "Popular in {category}", etc.
    private Double relevanceScore; // 0.0 to 1.0
}
