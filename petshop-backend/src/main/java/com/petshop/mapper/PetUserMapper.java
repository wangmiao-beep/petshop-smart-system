package com.petshop.mapper;

import com.petshop.entity.PetUser;
import org.apache.ibatis.annotations.Param;

public interface PetUserMapper {
    PetUser findByClientId(@Param("clientId") String clientId);
    PetUser findById(@Param("id") Long id);
    int insert(PetUser user);
}
