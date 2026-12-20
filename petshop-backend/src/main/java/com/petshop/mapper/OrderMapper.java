package com.petshop.mapper;

import com.petshop.entity.Order;
import com.petshop.entity.OrderItem;
import org.apache.ibatis.annotations.Param;
import java.util.List;

public interface OrderMapper {
    int insertOrder(Order order);
    int insertItem(OrderItem item);
    List<Order> listByUser(@Param("userId") Long userId);
    Order findByOrderNo(@Param("orderNo") String orderNo);
    List<OrderItem> findItems(@Param("orderNo") String orderNo);
}
