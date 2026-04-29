package com.salessavvy.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class ProductResponse {
    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private Integer stock;
    private String category;
    private String image;
    private String gender;
    private Double rating;

    @JsonProperty("imageUrl")
    public String getImageUrl() {
        return image;
    }
}
