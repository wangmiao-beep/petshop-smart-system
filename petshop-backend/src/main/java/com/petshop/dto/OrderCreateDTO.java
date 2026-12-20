package com.petshop.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public class OrderCreateDTO {
    @NotBlank(message = "请填写联系人")
    public String receiver;
    @Pattern(regexp = "^1[3-9]\\d{9}$", message = "手机号格式不正确")
    public String phone;
    public String address;
    public String remark;
}
