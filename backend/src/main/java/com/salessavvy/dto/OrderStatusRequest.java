package com.salessavvy.dto;

import com.salessavvy.entity.OrderStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class OrderStatusRequest {
    @NotNull
    private OrderStatus status;
}