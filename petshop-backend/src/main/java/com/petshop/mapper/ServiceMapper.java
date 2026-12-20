package com.petshop.mapper;

import com.petshop.entity.ServiceItem;
import org.apache.ibatis.annotations.Param;
import java.util.List;
import java.util.Map;

public interface ServiceMapper {
    List<ServiceItem> list(Map<String, Object> params);
    ServiceItem findById(@Param("id") Long id);
    List<ServiceItem> findByIds(@Param("ids") List<Long> ids);
}
