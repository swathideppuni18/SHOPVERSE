package com.salessavvy.service;

import com.salessavvy.dto.ProductRequest;
import com.salessavvy.dto.ProductResponse;
import com.salessavvy.entity.Product;
import com.salessavvy.exception.ResourceNotFoundException;
import com.salessavvy.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Locale;

@Slf4j
@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

        public List<ProductResponse> getAllProducts(String search, String category, String gender, BigDecimal minPrice, BigDecimal maxPrice, Double rating) {
        String normalizedSearch = normalize(search);
        String normalizedCategory = normalize(category);
        String normalizedGender = normalize(gender);

        log.info("Fetching products with filters search='{}', category='{}', gender='{}'", search, category, gender);

        return productRepository.findAll().stream()
                .filter(product -> normalizedSearch == null
                        || normalize(product.getName()).contains(normalizedSearch)
                        || normalize(product.getCategory()).contains(normalizedSearch))
                .filter(product -> normalizedCategory == null
                        || normalize(product.getCategory()).contains(normalizedCategory))
            .filter(product -> normalizedGender == null
                || "unisex".equals(normalize(product.getGender()))
                || normalize(product.getGender()).equals(normalizedGender))
                .filter(product -> minPrice == null || product.getPrice().compareTo(minPrice) >= 0)
                .filter(product -> maxPrice == null || product.getPrice().compareTo(maxPrice) <= 0)
                .filter(product -> rating == null || product.getRating() == null || product.getRating() >= rating)
                .map(this::toResponse)
                .toList();
    }

    public ProductResponse getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
        return toResponse(product);
    }

    public ProductResponse createProduct(ProductRequest request) {
        Product product = Product.builder()
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .stock(request.getStock())
                .category(request.getCategory())
            .image(request.resolveImage())
            .gender(request.getGender())
            .rating(request.getRating())
                .build();
        return toResponse(productRepository.save(product));
    }

    public ProductResponse updateProduct(Long id, ProductRequest request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setCategory(request.getCategory());
        product.setImage(request.resolveImage());
        product.setGender(request.getGender());
        product.setRating(request.getRating());

        return toResponse(productRepository.save(product));
    }

    public void deleteProduct(Long id) {
        if (!productRepository.existsById(id)) {
            throw new ResourceNotFoundException("Product not found");
        }
        productRepository.deleteById(id);
    }

    private ProductResponse toResponse(Product product) {
        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .stock(product.getStock())
                .category(product.getCategory())
                .image(product.getImage())
                .gender(product.getGender())
                .rating(product.getRating())
                .build();
    }

    private String normalize(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }

        return value.toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9]", "");
    }
}
