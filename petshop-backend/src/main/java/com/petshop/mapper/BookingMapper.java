package com.petshop.mapper;

import com.petshop.entity.Booking;
import org.apache.ibatis.annotations.Param;
import java.util.List;

public interface BookingMapper {
    int insert(Booking booking);
    List<Booking> listByUser(@Param("userId") Long userId);
}
