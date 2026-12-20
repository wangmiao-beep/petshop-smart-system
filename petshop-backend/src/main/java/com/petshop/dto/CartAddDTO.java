package com.petshop.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class CartAddDTO {
    @NotNull(message = "缺少商品编号")
    public Long productId;
    @Min(value = 1, message = "数量至少为 1")
    @Max(value = 99, message = "单次最多购买 99 件")
    public Integer quantity;
}
