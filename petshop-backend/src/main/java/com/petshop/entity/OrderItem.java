package com.petshop.entity;

import java.math.BigDecimal;

public class OrderItem {
    public Long id;
    public String orderNo;
    public Long productId;
    public String productName;
    public BigDecimal price;
    public Integer quantity;
    public String image;
}
