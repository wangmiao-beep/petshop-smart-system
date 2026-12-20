package com.petshop.service;

import com.petshop.common.BusinessException;
import com.petshop.dto.OrderCreateDTO;
import com.petshop.entity.*;
import com.petshop.mapper.CartMapper;
import com.petshop.mapper.OrderMapper;
import com.petshop.mapper.ProductMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
public class OrderService {
    private final OrderMapper orderMapper;
    private final CartMapper cartMapper;
    private final ProductMapper productMapper;

    public OrderService(OrderMapper orderMapper, CartMapper cartMapper, ProductMapper productMapper) {
        this.orderMapper = orderMapper;
        this.cartMapper = cartMapper;
        this.productMapper = productMapper;
    }

    @Transactional
    public Order create(Long userId, OrderCreateDTO dto) {
        List<CartItem> selected = cartMapper.listByUser(userId).stream()
                .filter(c -> c.selected != null && c.selected == 1).toList();
        if (selected.isEmpty()) throw new BusinessException("请先勾选要结算的商品");

        BigDecimal total = BigDecimal.ZERO;
        for (CartItem c : selected) {
            Product p = c.product;
            if (p == null) throw new BusinessException("商品已下架，请重新整理购物车");
            if (p.stock != null && p.stock < c.quantity) {
                throw new BusinessException(p.name + " 库存不足，当前仅剩 " + p.stock + " 件");
            }
            total = total.add(p.price.multiply(BigDecimal.valueOf(c.quantity)));
        }

        String orderNo = "PS" + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmmss"))
                + UUID.randomUUID().toString().substring(0, 6).toUpperCase();
        Order order = new Order();
        order.orderNo = orderNo;
        order.userId = userId;
        order.totalAmount = total.setScale(2, java.math.RoundingMode.HALF_UP);
        order.status = "待服务";
        order.receiver = dto.receiver;
        order.phone = dto.phone;
        order.address = dto.address == null ? "" : dto.address;
        order.remark = dto.remark == null ? "" : dto.remark;
        orderMapper.insertOrder(order);

        for (CartItem c : selected) {
            OrderItem item = new OrderItem();
            item.orderNo = orderNo;
            item.productId = c.productId;
            item.productName = c.product.name;
            item.price = c.product.price;
            item.quantity = c.quantity;
            item.image = c.product.image;
            orderMapper.insertItem(item);
            productMapper.deductStock(c.productId, c.quantity);
            cartMapper.deleteById(c.id, userId);
        }
        order.items = orderMapper.findItems(orderNo);
        return order;
    }

    public List<Order> list(Long userId) {
        return orderMapper.listByUser(userId);
    }

    public Order detail(Long userId, String orderNo) {
        Order order = orderMapper.findByOrderNo(orderNo);
        if (order == null || !order.userId.equals(userId)) {
            throw new BusinessException(404, "订单不存在");
        }
        order.items = orderMapper.findItems(orderNo);
        return order;
    }
}
