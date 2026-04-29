package com.salessavvy.service;

import com.salessavvy.dto.RecommendationResponse;
import com.salessavvy.entity.Order;
import com.salessavvy.entity.OrderItem;
import com.salessavvy.entity.Product;
import com.salessavvy.entity.User;
import com.salessavvy.repository.OrderRepository;
import com.salessavvy.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RecommendationService {

    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;
    private final CurrentUserService currentUserService;

    /**
     * Get product recommendations based on co-occurrence
     * (customers who bought this also bought that)
     */
    public List<RecommendationResponse> getRecommendations(Long productId, int limit) {
        Product baseProduct = productRepository.findById(productId).orElse(null);
        if (baseProduct == null) {
            return new ArrayList<>();
        }

        // Find all orders containing this product
        Map<Long, Integer> productCoOccurrence = new HashMap<>();

        List<Order> allOrders = orderRepository.findAll();
        boolean foundBaseProduct = false;

        for (Order order : allOrders) {
            boolean hasBaseProduct = order.getItems().stream()
                    .anyMatch(item -> item.getProduct().getId().equals(productId));

            if (hasBaseProduct) {
                foundBaseProduct = true;
                // Find other products in this order
                for (OrderItem item : order.getItems()) {
                    if (!item.getProduct().getId().equals(productId)) {
                        Long pid = item.getProduct().getId();
                        productCoOccurrence.put(pid, productCoOccurrence.getOrDefault(pid, 0) + 1);
                    }
                }
            }
        }

        if (!foundBaseProduct) {
            // Return products from the same category
            return getSameCategoryRecommendations(baseProduct, limit);
        }

        // Sort by frequency (collaborative filtering score)
        return productCoOccurrence.entrySet().stream()
                .sorted((a, b) -> b.getValue().compareTo(a.getValue()))
                .limit(limit)
                .map(entry -> {
                    Product product = productRepository.findById(entry.getKey()).orElse(null);
                    if (product == null) return null;
                    
                    double relevanceScore = Math.min(1.0, entry.getValue() / 5.0); // Normalize to 0-1
                    return RecommendationResponse.builder()
                            .productId(product.getId())
                            .productName(product.getName())
                            .category(product.getCategory())
                            .price(product.getPrice())
                            .imageUrl(product.getImageUrl())
                            .reason("Customers also bought")
                            .relevanceScore(relevanceScore)
                            .build();
                })
                .filter(Objects::nonNull)
                .collect(Collectors.toList());
    }

    /**
     * Get personalized recommendations based on user's order history
     */
    public List<RecommendationResponse> getPersonalizedRecommendations(int limit) {
        try {
            User user = currentUserService.getCurrentUser();
            List<Order> userOrders = orderRepository.findByUserOrderByOrderDateDesc(user);

            if (userOrders.isEmpty()) {
                return getPopularProducts(limit);
            }

            // Build user's purchase history
            Map<String, Integer> categoryPreferences = new HashMap<>();
            Set<Long> purchasedProducts = new HashSet<>();

            for (Order order : userOrders) {
                for (OrderItem item : order.getItems()) {
                    String category = item.getProduct().getCategory();
                    categoryPreferences.put(category, categoryPreferences.getOrDefault(category, 0) + 1);
                    purchasedProducts.add(item.getProduct().getId());
                }
            }

            // Find products in preferred categories that user hasn't bought
            List<Product> allProducts = productRepository.findAll();
            return allProducts.stream()
                    .filter(p -> !purchasedProducts.contains(p.getId()))
                    .filter(p -> categoryPreferences.containsKey(p.getCategory()))
                    .sorted((a, b) -> {
                        int scoreA = categoryPreferences.get(a.getCategory());
                        int scoreB = categoryPreferences.get(b.getCategory());
                        return Integer.compare(scoreB, scoreA);
                    })
                    .limit(limit)
                    .map(product -> RecommendationResponse.builder()
                            .productId(product.getId())
                            .productName(product.getName())
                            .category(product.getCategory())
                            .price(product.getPrice())
                            .imageUrl(product.getImageUrl())
                            .reason("Recommended for you")
                            .relevanceScore(0.8)
                            .build())
                    .collect(Collectors.toList());
        } catch (Exception e) {
            return getPopularProducts(limit);
        }
    }

    /**
     * Get popular products by category
     */
    public List<RecommendationResponse> getPopularByCategory(String category, int limit) {
        List<Product> allProducts = productRepository.findAll();
        return allProducts.stream()
                .filter(p -> p.getCategory() != null && p.getCategory().equalsIgnoreCase(category))
                .limit(limit)
                .map(product -> RecommendationResponse.builder()
                        .productId(product.getId())
                        .productName(product.getName())
                        .category(product.getCategory())
                        .price(product.getPrice())
                        .imageUrl(product.getImageUrl())
                        .reason("Popular in " + category)
                        .relevanceScore(0.7)
                        .build())
                .collect(Collectors.toList());
    }

    private List<RecommendationResponse> getSameCategoryRecommendations(Product baseProduct, int limit) {
        List<Product> allProducts = productRepository.findAll();
        return allProducts.stream()
                .filter(p -> p.getCategory() != null && p.getCategory().equals(baseProduct.getCategory()))
                .filter(p -> !p.getId().equals(baseProduct.getId()))
                .limit(limit)
                .map(product -> RecommendationResponse.builder()
                        .productId(product.getId())
                        .productName(product.getName())
                        .category(product.getCategory())
                        .price(product.getPrice())
                        .imageUrl(product.getImageUrl())
                        .reason("Similar category")
                        .relevanceScore(0.6)
                        .build())
                .collect(Collectors.toList());
    }

    private List<RecommendationResponse> getPopularProducts(int limit) {
        List<Product> allProducts = productRepository.findAll();
        return allProducts.stream()
                .limit(limit)
                .map(product -> RecommendationResponse.builder()
                        .productId(product.getId())
                        .productName(product.getName())
                        .category(product.getCategory())
                        .price(product.getPrice())
                        .imageUrl(product.getImageUrl())
                        .reason("Popular")
                        .relevanceScore(0.5)
                        .build())
                .collect(Collectors.toList());
    }
}
