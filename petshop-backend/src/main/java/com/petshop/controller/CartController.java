package com.petshop.controller;

import com.petshop.common.Result;
import com.petshop.dto.CartAddDTO;
import com.petshop.dto.CartUpdateDTO;
import com.petshop.entity.CartItem;
import com.petshop.entity.PetUser;
import com.petshop.service.CartService;
import com.petshop.service.CurrentUser;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
public class CartController {
    private final CartService cartService;
    private final CurrentUser currentUser;

    public CartController(CartService cartService, CurrentUser currentUser) {
        this.cartService = cartService;
        this.currentUser = currentUser;
    }

    @GetMapping
    public Result<List<CartItem>> list(
            @RequestHeader(value = "X-User-Id", required = false) String userId,
            @RequestHeader(value = "X-Client-Id", required = false) String clientId) {
        return Result.ok(cartService.list(currentUser.resolve(userId, clientId).id));
    }

    @PostMapping
    public Result<CartItem> add(
            @RequestHeader(value = "X-User-Id", required = false) String userId,
            @RequestHeader(value = "X-Client-Id", required = false) String clientId,
            @Valid @RequestBody CartAddDTO dto) {
        return Result.ok(cartService.add(currentUser.resolve(userId, clientId).id, dto));
    }

    @PutMapping("/{id}")
    public Result<Void> update(
            @RequestHeader(value = "X-User-Id", required = false) String userId,
            @RequestHeader(value = "X-Client-Id", required = false) String clientId,
            @PathVariable Long id, @Valid @RequestBody CartUpdateDTO dto) {
        cartService.update(currentUser.resolve(userId, clientId).id, id, dto);
        return Result.ok();
    }

    @DeleteMapping("/{id}")
    public Result<Void> remove(
            @RequestHeader(value = "X-User-Id", required = false) String userId,
            @RequestHeader(value = "X-Client-Id", required = false) String clientId,
            @PathVariable Long id) {
        cartService.remove(currentUser.resolve(userId, clientId).id, id);
        return Result.ok();
    }
}
