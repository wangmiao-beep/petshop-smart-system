package com.petshop.service;

import com.petshop.common.BusinessException;
import com.petshop.entity.*;
import com.petshop.mapper.*;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class CatalogService {
    private final CategoryMapper categoryMapper;
    private final ServiceMapper serviceMapper;
    private final ProductMapper productMapper;
    private final ReviewMapper reviewMapper;

    public CatalogService(CategoryMapper categoryMapper, ServiceMapper serviceMapper,
                          ProductMapper productMapper, ReviewMapper reviewMapper) {
        this.categoryMapper = categoryMapper;
        this.serviceMapper = serviceMapper;
        this.productMapper = productMapper;
        this.reviewMapper = reviewMapper;
    }

    public List<Category> categories() {
        return categoryMapper.list();
    }

    public List<ServiceItem> services(String categoryId, String petType, String keyword) {
        Map<String, Object> params = new HashMap<>();
        params.put("categoryId", categoryId);
        params.put("petType", petType);
        params.put("keyword", keyword);
        return serviceMapper.list(params);
    }

    public ServiceItem service(Long id) {
        ServiceItem item = serviceMapper.findById(id);
        if (item == null) throw new BusinessException(404, "服务不存在或已下架");
        return item;
    }

    public List<Product> products(String categoryId, String petType, String keyword, String sort) {
        Map<String, Object> params = new HashMap<>();
        params.put("categoryId", categoryId);
        params.put("petType", petType);
        params.put("keyword", keyword);
        params.put("sort", sort);
        return productMapper.list(params);
    }

    public Product product(Long id) {
        Product product = productMapper.findById(id);
        if (product == null) throw new BusinessException(404, "商品不存在或已下架");
        return product;
    }

    public List<Review> reviews(String targetType, Long targetId) {
        if (!"SERVICE".equals(targetType) && !"PRODUCT".equals(targetType)) {
            throw new BusinessException("评价类型不正确");
        }
        return reviewMapper.list(targetType, targetId);
    }
}
