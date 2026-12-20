package com.petshop.entity;

import java.math.BigDecimal;

public class Product {
    public Long id;
    public Long categoryId;
    public String name;
    public String subtitle;
    public BigDecimal price;
    public BigDecimal originalPrice;
    public String image;
    public String petType;
    public String tags;
    public Integer stock;
    public Integer sales;
    public Integer sort;
    public Integer status;
}
