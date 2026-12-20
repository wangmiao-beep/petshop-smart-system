package com.petshop.controller;

import com.petshop.common.Result;
import com.petshop.dto.AiConsultDTO;
import com.petshop.dto.AiRecommendDTO;
import com.petshop.service.AiService;
import com.petshop.service.CurrentUser;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AiController {
    private final AiService aiService;
    private final CurrentUser currentUser;

    public AiController(AiService aiService, CurrentUser currentUser) {
        this.aiService = aiService;
        this.currentUser = currentUser;
    }

    @PostMapping("/recommend")
    public Result<List<Map<String, Object>>> recommend(
            @RequestHeader(value = "X-User-Id", required = false) String userId,
            @RequestHeader(value = "X-Client-Id", required = false) String clientId,
            @RequestBody(required = false) AiRecommendDTO dto) {
        AiRecommendDTO body = dto == null ? new AiRecommendDTO() : dto;
        return Result.ok(aiService.recommend(currentUser.resolve(userId, clientId).id, body.petId, body.scene));
    }

    @PostMapping("/consult")
    public Result<Map<String, Object>> consult(
            @RequestHeader(value = "X-User-Id", required = false) String userId,
            @RequestHeader(value = "X-Client-Id", required = false) String clientId,
            @Valid @RequestBody AiConsultDTO dto) {
        return Result.ok(aiService.consult(currentUser.resolve(userId, clientId).id, dto.petId, dto.question));
    }

    @GetMapping("/hot-questions")
    public Result<List<String>> hotQuestions() {
        return Result.ok(aiService.suggestions());
    }
}
