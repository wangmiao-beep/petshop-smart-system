package com.petshop.service;

import com.petshop.common.BusinessException;
import com.petshop.dto.CartAddDTO;
import com.petshop.dto.CartUpdateDTO;
import com.petshop.entity.CartItem;
import com.petshop.entity.Product;
import com.petshop.mapper.CartMapper;
import com.petshop.mapper.ProductMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CartService {
    private final CartMapper cartMapper;
    private final ProductMapper productMapper;

    public CartService(CartMapper cartMapper, ProductMapper productMapper) {
        this.cartMapper = cartMapper;
        this.productMapper = productMapper;
    }

    public List<CartItem> list(Long userId) {
        return cartMapper.listByUser(userId);
    }

    @Transactional
    public CartItem add(Long userId, CartAddDTO dto) {
        Product product = productMapper.findById(dto.productId);
        if (product == null) throw new BusinessException(404, "商品不存在或已下架");
        int quantity = dto.quantity == null ? 1 : dto.quantity;
        if (product.stock != null && product.stock < quantity) {
            throw new BusinessException("库存不足，当前仅剩 " + product.stock + " 件");
        }
        CartItem existing = cartMapper.findByUserAndProduct(userId, dto.productId);
        if (existing != null) {
            int next = existing.quantity + quantity;
            if (product.stock != null && product.stock < next) {
                throw new BusinessException("库存不足，当前仅剩 " + product.stock + " 件");
            }
            existing.quantity = next;
            existing.selected = 1;
            cartMapper.update(existing);
            return existing;
        }
        CartItem item = new CartItem();
        item.userId = userId;
        item.productId = dto.productId;
        item.quantity = quantity;
        cartMapper.insert(item);
        return item;
    }

    @Transactional
    public void update(Long userId, Long itemId, CartUpdateDTO dto) {
        CartItem item = ownerItem(userId, itemId);
        if (dto.quantity != null && item.product != null && item.product.stock != null
                && dto.quantity > item.product.stock) {
            throw new BusinessException("库存不足，当前仅剩 " + item.product.stock + " 件");
        }
        item.quantity = dto.quantity;
        item.selected = dto.selected;
        cartMapper.update(item);
    }

    @Transactional
    public void remove(Long userId, Long itemId) {
        ownerItem(userId, itemId);
        cartMapper.deleteById(itemId, userId);
    }

    private CartItem ownerItem(Long userId, Long itemId) {
        CartItem item = cartMapper.listByUser(userId).stream()
                .filter(c -> c.id.equals(itemId)).findFirst().orElse(null);
        if (item == null) throw new BusinessException(404, "购物车条目不存在");
        return item;
    }
}
