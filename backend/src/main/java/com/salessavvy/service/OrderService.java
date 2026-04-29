package com.salessavvy.service;

import com.salessavvy.dto.CheckoutRequest;
import com.salessavvy.dto.OrderItemResponse;
import com.salessavvy.dto.OrderResponse;
import com.salessavvy.dto.OrderStatusRequest;
import com.salessavvy.entity.*;
import com.salessavvy.exception.BadRequestException;
import com.salessavvy.exception.ResourceNotFoundException;
import com.salessavvy.repository.CartItemRepository;
import com.salessavvy.repository.OrderRepository;
import com.salessavvy.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final CurrentUserService currentUserService;
    private final CartService cartService;

    @Transactional
    public OrderResponse placeOrder(CheckoutRequest request) {
        log.info("Starting checkout flow");
        User user = currentUserService.getCurrentUser();
        List<CartItem> cartItems = cartItemRepository.findByUser(user);

        if (cartItems.isEmpty()) {
            throw new BadRequestException("Cart is empty");
        }

        BigDecimal total = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>();

        for (CartItem cartItem : cartItems) {
            Product product = cartItem.getProduct();
            if (cartItem.getQuantity() > product.getStock()) {
                throw new BadRequestException("Insufficient stock for product: " + product.getName());
            }

            product.setStock(product.getStock() - cartItem.getQuantity());
            productRepository.save(product);

            BigDecimal lineTotal = product.getPrice().multiply(BigDecimal.valueOf(cartItem.getQuantity()));
            total = total.add(lineTotal);

            orderItems.add(OrderItem.builder()
                    .product(product)
                    .quantity(cartItem.getQuantity())
                    .unitPrice(product.getPrice())
                    .build());
        }

        Order order = Order.builder()
                .user(user)
                .orderDate(LocalDateTime.now())
                .status(OrderStatus.PLACED)
                .shippingAddress(request.getAddress())
                .totalAmount(total)
                .items(new ArrayList<>())
                .build();

        for (OrderItem item : orderItems) {
            item.setOrder(order);
            order.getItems().add(item);
        }

        Order savedOrder = orderRepository.save(order);
        cartService.clearCart(user);
        log.info("Order placed successfully. orderId={}, userId={}, total={}", savedOrder.getId(), user.getId(), savedOrder.getTotalAmount());

        return toResponse(savedOrder);
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> myOrders() {
        User user = currentUserService.getCurrentUser();
        List<OrderResponse> orders = orderRepository.findByUserOrderByOrderDateDesc(user).stream().map(this::toResponse).toList();
        log.info("Fetched {} orders for userId={}", orders.size(), user.getId());
        return orders;
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> allOrders() {
        return orderRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional
    public OrderResponse updateOrderStatus(Long orderId, OrderStatusRequest request) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        order.setStatus(request.getStatus());
        return toResponse(orderRepository.save(order));
    }

    private OrderResponse toResponse(Order order) {
        List<OrderItemResponse> items = order.getItems().stream().map(item -> {
            BigDecimal lineTotal = item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
            return OrderItemResponse.builder()
                    .productId(item.getProduct().getId())
                    .productName(item.getProduct().getName())
                    .quantity(item.getQuantity())
                    .unitPrice(item.getUnitPrice())
                    .lineTotal(lineTotal)
                    .imageUrl(item.getProduct().getImageUrl())
                    .build();
        }).toList();

        return OrderResponse.builder()
                .id(order.getId())
            .customerId(order.getUser().getId())
            .customerName(order.getUser().getName())
            .customerEmail(order.getUser().getEmail())
                .orderDate(order.getOrderDate())
                .status(order.getStatus())
                .totalAmount(order.getTotalAmount())
                .shippingAddress(order.getShippingAddress())
                .items(items)
                .build();
    }
}
