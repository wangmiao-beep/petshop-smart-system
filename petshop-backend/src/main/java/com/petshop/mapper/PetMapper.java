package com.petshop.mapper;

import com.petshop.entity.Pet;
import org.apache.ibatis.annotations.Param;
import java.util.List;

public interface PetMapper {
    List<Pet> listByOwner(@Param("ownerId") Long ownerId);
    Pet findById(@Param("id") Long id);
    int insert(Pet pet);
}
