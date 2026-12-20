package com.petshop.entity;

import java.time.LocalDateTime;

public class CartItem {
    public Long id;
    public Long userId;
    public Long productId;
    public Integer quantity;
    public Integer selected;
    public LocalDateTime createdAt;
    // 关联商品信息，联表查询返回
    public Product product;
}
