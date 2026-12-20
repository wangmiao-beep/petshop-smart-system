package com.petshop.entity;

import java.math.BigDecimal;

public class ServiceItem {
    public Long id;
    public Long categoryId;
    public String name;
    public String subtitle;
    public BigDecimal price;
    public BigDecimal originalPrice;
    public Integer durationMin;
    public String image;
    public String petType;
    public String tags;
    public Integer sort;
    public Integer status;
}
