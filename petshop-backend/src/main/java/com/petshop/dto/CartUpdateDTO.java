package com.petshop.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;

public class CartUpdateDTO {
    @Min(value = 1, message = "数量至少为 1")
    @Max(value = 99, message = "单次最多购买 99 件")
    public Integer quantity;
    public Integer selected;
}
