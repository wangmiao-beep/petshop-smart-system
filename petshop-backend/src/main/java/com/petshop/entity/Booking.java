package com.petshop.entity;

import java.time.LocalDateTime;

public class Booking {
    public Long id;
    public String orderNo;
    public Long userId;
    public Long serviceId;
    public Long petId;
    public String appointmentTime;
    public String receiver;
    public String phone;
    public String status;
    public LocalDateTime createdAt;
    public String serviceName;
    public String serviceImage;
}
