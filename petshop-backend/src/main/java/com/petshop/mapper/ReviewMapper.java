package com.petshop.mapper;

import com.petshop.entity.Review;
import org.apache.ibatis.annotations.Param;
import java.util.List;

public interface ReviewMapper {
    List<Review> list(@Param("targetType") String targetType, @Param("targetId") Long targetId);
}
