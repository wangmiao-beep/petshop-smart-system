package com.petshop.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AiConsultDTO {
    @NotBlank(message = "请输入你的问题")
    @Size(max = 200, message = "问题请控制在 200 字以内")
    public String question;
    public Long petId;
}
