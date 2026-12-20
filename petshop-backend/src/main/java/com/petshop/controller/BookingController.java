package com.petshop.controller;

import com.petshop.common.Result;
import com.petshop.dto.BookingCreateDTO;
import com.petshop.entity.Booking;
import com.petshop.service.BookingService;
import com.petshop.service.CurrentUser;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {
    private final BookingService bookingService;
    private final CurrentUser currentUser;

    public BookingController(BookingService bookingService, CurrentUser currentUser) {
        this.bookingService = bookingService;
        this.currentUser = currentUser;
    }

    @PostMapping
    public Result<Booking> create(
            @RequestHeader(value = "X-User-Id", required = false) String userId,
            @RequestHeader(value = "X-Client-Id", required = false) String clientId,
            @Valid @RequestBody BookingCreateDTO dto) {
        return Result.ok(bookingService.create(currentUser.resolve(userId, clientId).id, dto));
    }

    @GetMapping
    public Result<List<Booking>> list(
            @RequestHeader(value = "X-User-Id", required = false) String userId,
            @RequestHeader(value = "X-Client-Id", required = false) String clientId) {
        return Result.ok(bookingService.list(currentUser.resolve(userId, clientId).id));
    }
}
