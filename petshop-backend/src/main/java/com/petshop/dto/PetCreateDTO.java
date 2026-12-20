package com.petshop.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public class PetCreateDTO {
    @NotBlank(message = "请填写宠物昵称")
    public String name;
    @NotBlank(message = "请填写品种")
    public String breed;
    @Pattern(regexp = "CAT|DOG|OTHER", message = "宠物类型不正确")
    public String petType;
    @Min(value = 0, message = "月龄不能为负数")
    @Max(value = 300, message = "月龄超出范围")
    public Integer ageMonths;
    public String gender;
    public String coat;
    public Double weightKg;
    public String avatar;
    public String notes;
}
