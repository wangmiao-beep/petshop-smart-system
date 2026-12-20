package com.petshop.mapper;

import com.petshop.entity.CartItem;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface CartMapper {
    List<CartItem> listByUser(@Param("userId") Long userId);
    CartItem findByUserAndProduct(@Param("userId") Long userId, @Param("productId") Long productId);
    int insert(CartItem item);
    int update(CartItem item);
    int deleteById(@Param("id") Long id, @Param("userId") Long userId);
    int clearByUser(@Param("userId") Long userId);
}
