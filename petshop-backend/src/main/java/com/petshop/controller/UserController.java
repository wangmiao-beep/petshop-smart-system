package com.petshop.controller;

import com.petshop.common.Result;
import com.petshop.entity.PetUser;
import com.petshop.service.CurrentUser;
import com.petshop.service.PetUserService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final PetUserService userService;
    private final CurrentUser currentUser;

    public UserController(PetUserService userService, CurrentUser currentUser) {
        this.userService = userService;
        this.currentUser = currentUser;
    }

    @PostMapping("/login")
    public Result<PetUser> login(@RequestBody Map<String, String> body) {
        return Result.ok(userService.ensureUser(body.get("clientId")));
    }

    @GetMapping("/me")
    public Result<PetUser> me(@RequestHeader(value = "X-User-Id", required = false) String userId,
                              @RequestHeader(value = "X-Client-Id", required = false) String clientId) {
        return Result.ok(currentUser.resolve(userId, clientId));
    }
}
