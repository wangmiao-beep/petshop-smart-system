package com.petshop.mapper;

import com.petshop.entity.Product;
import org.apache.ibatis.annotations.Param;
import java.util.List;
import java.util.Map;

public interface ProductMapper {
    List<Product> list(Map<String, Object> params);
    Product findById(@Param("id") Long id);
    List<Product> findByIds(@Param("ids") List<Long> ids);
    int deductStock(@Param("id") Long id, @Param("quantity") Integer quantity);
}
