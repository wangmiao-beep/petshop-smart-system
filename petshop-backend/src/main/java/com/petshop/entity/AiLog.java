package com.petshop.entity;

import java.time.LocalDateTime;

public class AiLog {
    public Long id;
    public Long userId;
    public String question;
    public String intent;
    public String answer;
    public String relatedType;
    public Long relatedId;
    public LocalDateTime createdAt;
}
