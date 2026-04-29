package com.salessavvy.service;

import com.salessavvy.dto.SearchSuggestionResponse;
import com.salessavvy.entity.Product;
import com.salessavvy.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SmartSearchService {

    private final ProductRepository productRepository;

    /**
     * Get autocomplete suggestions for search query
     */
    public List<SearchSuggestionResponse> getAutocompleteSuggestions(String query, int limit) {
        if (query == null || query.trim().isEmpty()) {
            return new ArrayList<>();
        }

        String queryLower = query.toLowerCase().trim();
        List<Product> allProducts = productRepository.findAll();

        // Collect all unique categories
        Set<String> categories = allProducts.stream()
                .map(Product::getCategory)
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());

        List<SearchSuggestionResponse> suggestions = new ArrayList<>();

        // Add product suggestions (exact and fuzzy matches)
        allProducts.stream()
                .map(p -> {
                    int score = calculateMatchScore(p.getName(), queryLower);
                    return new AbstractMap.SimpleEntry<>(p, score);
                })
                .filter(entry -> entry.getValue() > 0)
                .sorted((a, b) -> b.getValue().compareTo(a.getValue()))
                .limit(Math.max(3, limit / 2))
                .forEach(entry -> {
                    Product p = entry.getKey();
                    suggestions.add(SearchSuggestionResponse.builder()
                            .suggestion(p.getName())
                            .type("product")
                            .relevanceScore(entry.getValue())
                            .build());
                });

        // Add category suggestions
        categories.stream()
                .map(c -> {
                    int score = calculateMatchScore(c, queryLower);
                    return new AbstractMap.SimpleEntry<>(c, score);
                })
                .filter(entry -> entry.getValue() > 0)
                .sorted((a, b) -> b.getValue().compareTo(a.getValue()))
                .limit(Math.max(2, limit / 3))
                .forEach(entry -> {
                    suggestions.add(SearchSuggestionResponse.builder()
                            .suggestion(entry.getKey())
                            .type("category")
                            .relevanceScore(entry.getValue())
                            .build());
                });

        // Sort by relevance and limit
        return suggestions.stream()
                .sorted((a, b) -> b.getRelevanceScore().compareTo(a.getRelevanceScore()))
                .limit(limit)
                .collect(Collectors.toList());
    }

    /**
     * Perform fuzzy search with Levenshtein-like distance
     */
    public List<Product> fuzzySearch(String query, int limit) {
        if (query == null || query.trim().isEmpty()) {
            return new ArrayList<>();
        }

        String queryLower = query.toLowerCase().trim();
        List<Product> allProducts = productRepository.findAll();

        // Score each product based on name and category match
        return allProducts.stream()
                .map(product -> {
                    int nameScore = calculateMatchScore(product.getName(), queryLower);
                    int categoryScore = calculateMatchScore(product.getCategory(), queryLower);
                    int descriptionScore = calculateMatchScore(product.getDescription(), queryLower) / 2;
                    int totalScore = nameScore + categoryScore + descriptionScore;
                    return new AbstractMap.SimpleEntry<>(product, totalScore);
                })
                .filter(entry -> entry.getValue() > 0)
                .sorted((a, b) -> b.getValue().compareTo(a.getValue()))
                .limit(limit)
                .map(AbstractMap.SimpleEntry::getKey)
                .collect(Collectors.toList());
    }

    /**
     * Calculate similarity score between query and target
     * Using a combination of:
     * - Exact substring match
     * - Levenshtein distance
     * - Word-based matching
     */
    private int calculateMatchScore(String target, String query) {
        if (target == null || query == null) {
            return 0;
        }

        String targetLower = target.toLowerCase();
        int score = 0;

        // Exact match
        if (targetLower.equals(query)) {
            return 100;
        }

        // Starts with match
        if (targetLower.startsWith(query)) {
            score += 80;
        }

        // Contains match
        if (targetLower.contains(query)) {
            score += 50;
        }

        // Word-based matching
        String[] words = targetLower.split("\\s+");
        for (String word : words) {
            if (word.startsWith(query)) {
                score += 40;
            }
            if (word.equals(query)) {
                score += 60;
            }
        }

        // Levenshtein distance for partial matches
        if (score == 0) {
            int distance = levenshteinDistance(targetLower, query);
            int maxLen = Math.max(targetLower.length(), query.length());
            if (distance < maxLen) {
                score = Math.max(1, (maxLen - distance) * 100 / maxLen);
            }
        }

        return Math.min(score, 100);
    }

    /**
     * Calculate Levenshtein distance between two strings
     * Lower distance = more similar
     */
    private int levenshteinDistance(String s1, String s2) {
        int[][] dp = new int[s1.length() + 1][s2.length() + 1];

        for (int i = 0; i <= s1.length(); i++) {
            dp[i][0] = i;
        }
        for (int j = 0; j <= s2.length(); j++) {
            dp[0][j] = j;
        }

        for (int i = 1; i <= s1.length(); i++) {
            for (int j = 1; j <= s2.length(); j++) {
                int cost = s1.charAt(i - 1) == s2.charAt(j - 1) ? 0 : 1;
                dp[i][j] = Math.min(
                        Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1),
                        dp[i - 1][j - 1] + cost
                );
            }
        }

        return dp[s1.length()][s2.length()];
    }
}
