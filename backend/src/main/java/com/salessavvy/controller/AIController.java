package com.salessavvy.controller;

import com.salessavvy.dto.ProductResponse;
import com.salessavvy.dto.RecommendationResponse;
import com.salessavvy.dto.SearchSuggestionResponse;
import com.salessavvy.dto.SentimentAnalysisResponse;
import com.salessavvy.service.RecommendationService;
import com.salessavvy.service.SmartSearchService;
import com.salessavvy.service.SentimentAnalysisService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AIController {

    private final RecommendationService recommendationService;
    private final SmartSearchService smartSearchService;
    private final SentimentAnalysisService sentimentAnalysisService;

    // ============================================
    // RECOMMENDATION ENDPOINTS
    // ============================================

    /**
     * Get product recommendations based on a specific product
     * Customers who bought this product also bought...
     */
    @GetMapping("/recommend/{productId}")
    public ResponseEntity<List<RecommendationResponse>> getProductRecommendations(
            @PathVariable Long productId,
            @RequestParam(defaultValue = "5") int limit
    ) {
        List<RecommendationResponse> recommendations = recommendationService.getRecommendations(productId, limit);
        return ResponseEntity.ok(recommendations);
    }

    /**
     * Get personalized recommendations for the current user
     */
    @GetMapping("/recommend/personalized")
    public ResponseEntity<List<RecommendationResponse>> getPersonalizedRecommendations(
            @RequestParam(defaultValue = "5") int limit
    ) {
        List<RecommendationResponse> recommendations = recommendationService.getPersonalizedRecommendations(limit);
        return ResponseEntity.ok(recommendations);
    }

    /**
     * Get popular products by category
     */
    @GetMapping("/recommend/category/{category}")
    public ResponseEntity<List<RecommendationResponse>> getPopularByCategory(
            @PathVariable String category,
            @RequestParam(defaultValue = "5") int limit
    ) {
        List<RecommendationResponse> recommendations = recommendationService.getPopularByCategory(category, limit);
        return ResponseEntity.ok(recommendations);
    }

    // ============================================
    // SMART SEARCH ENDPOINTS
    // ============================================

    /**
     * Get autocomplete suggestions for search
     */
    @GetMapping("/search/autocomplete")
    public ResponseEntity<List<SearchSuggestionResponse>> getAutocompleteSuggestions(
            @RequestParam String q,
            @RequestParam(defaultValue = "10") int limit
    ) {
        List<SearchSuggestionResponse> suggestions = smartSearchService.getAutocompleteSuggestions(q, limit);
        return ResponseEntity.ok(suggestions);
    }

    /**
     * Perform fuzzy search for products
     */
    @GetMapping("/search/fuzzy")
    public ResponseEntity<List<ProductResponse>> fuzzySearch(
            @RequestParam String q,
            @RequestParam(defaultValue = "10") int limit
    ) {
        var results = smartSearchService.fuzzySearch(q, limit).stream()
                .map(product -> ProductResponse.builder()
                        .id(product.getId())
                        .name(product.getName())
                        .description(product.getDescription())
                        .category(product.getCategory())
                        .price(product.getPrice())
                        .stock(product.getStock())
                    .image(product.getImage())
                    .gender(product.getGender())
                    .rating(product.getRating())
                        .build())
                .toList();
        return ResponseEntity.ok(results);
    }

    // ============================================
    // SENTIMENT ANALYSIS ENDPOINTS
    // ============================================

    /**
     * Analyze sentiment of a text (e.g., product review)
     */
    @PostMapping("/sentiment/analyze")
    public ResponseEntity<SentimentAnalysisResponse> analyzeSentiment(
            @RequestBody SentimentRequest request
    ) {
        String text = request.getText();
        if (text == null || text.trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        SentimentAnalysisResponse analysis = sentimentAnalysisService.analyzeSentiment(text);
        return ResponseEntity.ok(analysis);
    }

    /**
     * Health check for AI endpoints
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "healthy");
        response.put("recommendation", "active");
        response.put("search", "active");
        response.put("sentiment", "active");
        return ResponseEntity.ok(response);
    }

    public static class SentimentRequest {
        private String text;

        public String getText() {
            return text;
        }

        public void setText(String text) {
            this.text = text;
        }
    }
}
