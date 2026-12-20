package com.petshop.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class Order {
    public Long id;
    public String orderNo;
    public Long userId;
    public BigDecimal totalAmount;
    public String status;
    public String receiver;
    public String phone;
    public String address;
    public String remark;
    public LocalDateTime createdAt;
    public List<OrderItem> items;
}
