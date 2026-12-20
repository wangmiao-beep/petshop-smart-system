package com.petshop.service;

import com.petshop.common.BusinessException;
import com.petshop.entity.PetUser;
import com.petshop.mapper.PetUserMapper;
import org.springframework.stereotype.Service;

@Service
public class CurrentUser {
    private final PetUserMapper mapper;
    private final PetUserService userService;

    public CurrentUser(PetUserMapper mapper, PetUserService userService) {
        this.mapper = mapper;
        this.userService = userService;
    }

    public PetUser resolve(String userIdHeader, String clientIdHeader) {
        if (userIdHeader != null && !userIdHeader.isBlank()) {
            try {
                PetUser user = mapper.findById(Long.parseLong(userIdHeader));
                if (user != null) return user;
            } catch (NumberFormatException ignored) {
                // 无效用户标识时尝试客户端标识
            }
        }
        if (clientIdHeader != null && !clientIdHeader.isBlank()) {
            return userService.ensureUser(clientIdHeader);
        }
        throw new BusinessException(401, "请先完成用户初始化");
    }
}
