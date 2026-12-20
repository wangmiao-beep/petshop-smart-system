const api = require('../../utils/api');

Page({
    data: {
        state: 'loading',
        error: '',
        productId: 0,
        product: {},
        tagList: [],
        recommendReason: '',
        reviews: []
    },

    onLoad(options) {
        this.setData({ productId: options.id });
        this.load();
    },

    async load() {
        this.setData({ state: 'loading', error: '' });
        try {
            const product = await api.product(this.data.productId);
            const tagList = (product.tags || '').split(/[,，、]/).map(s => s.trim()).filter(s => s);
            let recommendReason = '';
            let reviews = [];
            try {
                const recs = await api.recommend({ scene: 'PRODUCT' });
                const hit = recs.filter(r => r.type === 'PRODUCT' && Number(r.id) === Number(product.id))[0];
                if (hit) recommendReason = hit.reason;
            } catch (e) {}
            try {
                reviews = await api.reviews('PRODUCT', product.id);
            } catch (e) {}
            this.setData({ state: 'ready', product, tagList, recommendReason, reviews });
        } catch (e) {
            this.setData({ state: 'error', error: e.message || '加载失败' });
        }
    },

    async addCart() {
        wx.showLoading({ title: '加入中' });
        try {
            await api.addToCart(this.data.productId, 1);
            wx.hideLoading();
            wx.showToast({ title: '已加入购物车', icon: 'success' });
        } catch (e) {
            wx.hideLoading();
            wx.showToast({ title: e.message || '加入失败', icon: 'none' });
        }
    },

    async buyNow() {
        await this.addCart();
        wx.switchTab({ url: '/pages/cart/cart' });
    }
});
