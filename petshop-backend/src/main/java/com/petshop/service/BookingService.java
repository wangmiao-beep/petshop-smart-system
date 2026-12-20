package com.petshop.service;

import com.petshop.common.BusinessException;
import com.petshop.dto.BookingCreateDTO;
import com.petshop.entity.Booking;
import com.petshop.entity.Pet;
import com.petshop.entity.ServiceItem;
import com.petshop.mapper.BookingMapper;
import com.petshop.mapper.PetMapper;
import com.petshop.mapper.ServiceMapper;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;

@Service
public class BookingService {
    private final BookingMapper mapper;
    private final ServiceMapper serviceMapper;
    private final PetMapper petMapper;

    public BookingService(BookingMapper mapper, ServiceMapper serviceMapper, PetMapper petMapper) {
        this.mapper = mapper;
        this.serviceMapper = serviceMapper;
        this.petMapper = petMapper;
    }

    public Booking create(Long userId, BookingCreateDTO dto) {
        ServiceItem service = serviceMapper.findById(dto.serviceId);
        if (service == null) throw new BusinessException(404, "服务项目不存在或已下架");
        if (dto.petId != null && dto.petId > 0) {
            Pet pet = petMapper.findById(dto.petId);
            if (pet == null || !pet.ownerId.equals(userId)) {
                throw new BusinessException(403, "请选择自己的宠物档案");
            }
        }
        Booking booking = new Booking();
        booking.orderNo = "BK" + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmmss"))
                + UUID.randomUUID().toString().substring(0, 6).toUpperCase();
        booking.userId = userId;
        booking.serviceId = dto.serviceId;
        booking.petId = dto.petId == null ? 0L : dto.petId;
        booking.appointmentTime = dto.appointmentTime;
        booking.receiver = dto.receiver;
        booking.phone = dto.phone;
        booking.status = "待确认";
        mapper.insert(booking);
        booking.serviceName = service.name;
        booking.serviceImage = service.image;
        return booking;
    }

    public List<Booking> list(Long userId) {
        return mapper.listByUser(userId);
    }
}
