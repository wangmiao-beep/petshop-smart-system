package com.petshop.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

public class BookingCreateDTO {
    @NotNull(message = "请选择服务项目")
    public Long serviceId;
    public Long petId;
    @NotBlank(message = "请选择到店时间")
    public String appointmentTime;
    @NotBlank(message = "请填写联系人")
    public String receiver;
    @Pattern(regexp = "^1[3-9]\\d{9}$", message = "手机号格式不正确")
    public String phone;
}
