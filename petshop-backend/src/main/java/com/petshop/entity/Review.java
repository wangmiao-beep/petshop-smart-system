package com.petshop.entity;

import java.time.LocalDateTime;

public class Review {
    public Long id;
    public String targetType;
    public Long targetId;
    public String userName;
    public String avatar;
    public Integer rating;
    public String content;
    public LocalDateTime createdAt;
}
