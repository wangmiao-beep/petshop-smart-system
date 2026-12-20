package com.petshop.controller;

import com.petshop.common.Result;
import com.petshop.dto.OrderCreateDTO;
import com.petshop.entity.Order;
import com.petshop.service.CurrentUser;
import com.petshop.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderService orderService;
    private final CurrentUser currentUser;

    public OrderController(OrderService orderService, CurrentUser currentUser) {
        this.orderService = orderService;
        this.currentUser = currentUser;
    }

    @PostMapping
    public Result<Order> create(
            @RequestHeader(value = "X-User-Id", required = false) String userId,
            @RequestHeader(value = "X-Client-Id", required = false) String clientId,
            @Valid @RequestBody OrderCreateDTO dto) {
        return Result.ok(orderService.create(currentUser.resolve(userId, clientId).id, dto));
    }

    @GetMapping
    public Result<List<Order>> list(
            @RequestHeader(value = "X-User-Id", required = false) String userId,
            @RequestHeader(value = "X-Client-Id", required = false) String clientId) {
        return Result.ok(orderService.list(currentUser.resolve(userId, clientId).id));
    }

    @GetMapping("/{orderNo}")
    public Result<Order> detail(
            @RequestHeader(value = "X-User-Id", required = false) String userId,
            @RequestHeader(value = "X-Client-Id", required = false) String clientId,
            @PathVariable String orderNo) {
        return Result.ok(orderService.detail(currentUser.resolve(userId, clientId).id, orderNo));
    }
}
