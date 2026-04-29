package com.salessavvy.service;

import com.salessavvy.dto.CartItemRequest;
import com.salessavvy.dto.CartItemResponse;
import com.salessavvy.dto.CartResponse;
import com.salessavvy.entity.CartItem;
import com.salessavvy.entity.Product;
import com.salessavvy.entity.User;
import com.salessavvy.exception.BadRequestException;
import com.salessavvy.exception.ResourceNotFoundException;
import com.salessavvy.repository.CartItemRepository;
import com.salessavvy.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final CurrentUserService currentUserService;

    public CartResponse getCart() {
        User user = currentUserService.getCurrentUser();
        List<CartItem> items = cartItemRepository.findByUser(user);
        return toCartResponse(items);
    }

    public CartResponse addToCart(CartItemRequest request) {
        User user = currentUserService.getCurrentUser();
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        if (request.getQuantity() > product.getStock()) {
            throw new BadRequestException("Requested quantity exceeds available stock");
        }

        CartItem item = cartItemRepository.findByUserAndProduct(user, product)
                .orElse(CartItem.builder().user(user).product(product).quantity(0).build());

        int newQty = item.getQuantity() + request.getQuantity();
        if (newQty > product.getStock()) {
            throw new BadRequestException("Total quantity in cart exceeds available stock");
        }

        item.setQuantity(newQty);
        cartItemRepository.save(item);

        return getCart();
    }

    public CartResponse updateQuantity(Long cartItemId, Integer quantity) {
        if (quantity < 1) {
            throw new BadRequestException("Quantity must be at least 1");
        }

        User user = currentUserService.getCurrentUser();
        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Cart item does not belong to current user");
        }

        if (quantity > item.getProduct().getStock()) {
            throw new BadRequestException("Requested quantity exceeds available stock");
        }

        item.setQuantity(quantity);
        cartItemRepository.save(item);

        return getCart();
    }

    public CartResponse removeItem(Long cartItemId) {
        User user = currentUserService.getCurrentUser();
        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Cart item does not belong to current user");
        }

        cartItemRepository.delete(item);
        return getCart();
    }

    public void clearCart(User user) {
        cartItemRepository.deleteByUser(user);
    }

    private CartResponse toCartResponse(List<CartItem> items) {
        List<CartItemResponse> itemResponses = items.stream().map(item -> {
            BigDecimal lineTotal = item.getProduct().getPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
            return CartItemResponse.builder()
                    .id(item.getId())
                    .productId(item.getProduct().getId())
                    .productName(item.getProduct().getName())
                    .unitPrice(item.getProduct().getPrice())
                    .quantity(item.getQuantity())
                    .lineTotal(lineTotal)
                    .imageUrl(item.getProduct().getImageUrl())
                    .build();
        }).toList();

        BigDecimal subtotal = itemResponses.stream()
                .map(CartItemResponse::getLineTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return CartResponse.builder()
                .items(itemResponses)
                .subtotal(subtotal)
                .build();
    }
}
