package com.petshop.service;

import com.petshop.common.BusinessException;
import com.petshop.entity.PetUser;
import com.petshop.mapper.PetUserMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PetUserService {
    private final PetUserMapper mapper;

    public PetUserService(PetUserMapper mapper) {
        this.mapper = mapper;
    }

    @Transactional
    public PetUser ensureUser(String clientId) {
        if (clientId == null || clientId.isBlank() || clientId.length() > 64) {
            throw new BusinessException("客户端标识无效");
        }
        PetUser existing = mapper.findByClientId(clientId);
        if (existing != null) {
            return existing;
        }
        PetUser user = new PetUser();
        user.clientId = clientId;
        user.nickname = "宠友";
        user.avatar = "";
        mapper.insert(user);
        return user;
    }

    public PetUser findById(Long id) {
        PetUser user = mapper.findById(id);
        if (user == null) {
            throw new BusinessException(404, "用户不存在");
        }
        return user;
    }
}
