package com.petshop.controller;

import com.petshop.common.Result;
import com.petshop.entity.*;
import com.petshop.service.CatalogService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CatalogController {
    private final CatalogService catalogService;

    public CatalogController(CatalogService catalogService) {
        this.catalogService = catalogService;
    }

    @GetMapping("/categories")
    public Result<List<Category>> categories() {
        return Result.ok(catalogService.categories());
    }

    @GetMapping("/services")
    public Result<List<ServiceItem>> services(
            @RequestParam(required = false) String categoryId,
            @RequestParam(required = false) String petType,
            @RequestParam(required = false) String keyword) {
        return Result.ok(catalogService.services(categoryId, petType, keyword));
    }

    @GetMapping("/services/{id}")
    public Result<ServiceItem> service(@PathVariable Long id) {
        return Result.ok(catalogService.service(id));
    }

    @GetMapping("/products")
    public Result<List<Product>> products(
            @RequestParam(required = false) String categoryId,
            @RequestParam(required = false) String petType,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String sort) {
        return Result.ok(catalogService.products(categoryId, petType, keyword, sort));
    }

    @GetMapping("/products/{id}")
    public Result<Product> product(@PathVariable Long id) {
        return Result.ok(catalogService.product(id));
    }

    @GetMapping("/reviews")
    public Result<List<Review>> reviews(@RequestParam String targetType, @RequestParam Long targetId) {
        return Result.ok(catalogService.reviews(targetType, targetId));
    }
}
