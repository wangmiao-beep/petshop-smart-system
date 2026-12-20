package com.petshop.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class Pet {
    public Long id;
    public Long ownerId;
    public String name;
    public String breed;
    public String petType;
    public Integer ageMonths;
    public String gender;
    public String coat;
    public BigDecimal weightKg;
    public String avatar;
    public String notes;
    public LocalDateTime createdAt;
}
