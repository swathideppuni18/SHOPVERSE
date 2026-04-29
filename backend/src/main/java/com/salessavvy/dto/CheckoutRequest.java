package com.salessavvy.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class CheckoutRequest {
    @NotNull
    private Long userId;

    @NotNull
    private List<ItemRequest> items;

    @NotNull
    private BigDecimal totalAmount;

    @NotBlank
    private String address;

    @Data
    public static class ItemRequest {
        @NotNull
        private Long productId;
        
        @NotNull
        private Integer quantity;
    }
}
