package com.petshop.controller;

import com.petshop.common.Result;
import com.petshop.dto.PetCreateDTO;
import com.petshop.entity.Pet;
import com.petshop.entity.PetUser;
import com.petshop.service.CurrentUser;
import com.petshop.service.PetService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/pets")
public class PetController {
    private final PetService petService;
    private final CurrentUser currentUser;

    public PetController(PetService petService, CurrentUser currentUser) {
        this.petService = petService;
        this.currentUser = currentUser;
    }

    @GetMapping
    public Result<List<Pet>> list(@RequestHeader(value = "X-User-Id", required = false) String userId,
                                  @RequestHeader(value = "X-Client-Id", required = false) String clientId) {
        PetUser user = currentUser.resolve(userId, clientId);
        return Result.ok(petService.list(user.id));
    }

    @GetMapping("/{id}")
    public Result<Pet> detail(@PathVariable Long id) {
        return Result.ok(petService.find(id));
    }

    @PostMapping
    public Result<Pet> create(@RequestHeader(value = "X-User-Id", required = false) String userId,
                              @RequestHeader(value = "X-Client-Id", required = false) String clientId,
                              @Valid @RequestBody PetCreateDTO dto) {
        PetUser user = currentUser.resolve(userId, clientId);
        return Result.ok(petService.create(user.id, dto));
    }

    @GetMapping("/{id}/plan")
    public Result<Map<String, Object>> plan(@PathVariable Long id,
                                            @RequestHeader(value = "X-User-Id", required = false) String userId,
                                            @RequestHeader(value = "X-Client-Id", required = false) String clientId) {
        PetUser user = currentUser.resolve(userId, clientId);
        return Result.ok(petService.carePlan(id, user.id));
    }
}
