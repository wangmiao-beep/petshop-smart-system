const api = require('../../utils/api');

Page({
    data: {
        state: 'loading',
        error: '',
        keyword: '',
        categories: [],
        activeCategory: 0,
        sort: 'default',
        products: []
    },

    onLoad(options) {
        if (options.keyword) this.setData({ keyword: decodeURIComponent(options.keyword) });
        this.loadCategories();
        this.load();
    },

    async loadCategories() {
        try {
            const all = await api.categories();
            this.setData({ categories: all.filter(c => c.id >= 4) });
        } catch (e) {}
    },

    async load() {
        this.setData({ state: 'loading', error: '' });
        try {
            const params = { sort: this.data.sort === 'default' ? '' : this.data.sort };
            if (this.data.activeCategory) params.categoryId = this.data.activeCategory;
            if (this.data.keyword) params.keyword = this.data.keyword;
            const products = await api.products(params);
            this.setData({ state: 'ready', products });
        } catch (e) {
            this.setData({ state: 'error', error: e.message || '加载失败' });
        }
    },

    switchCategory(event) {
        this.setData({ activeCategory: Number(event.currentTarget.dataset.id) });
        this.load();
    },

    switchSort(event) {
        this.setData({ sort: event.currentTarget.dataset.sort });
        this.load();
    },

    onSearch(event) {
        this.setData({ keyword: (event.detail.value || '').trim() });
        this.load();
    },

    goDetail(event) {
        wx.navigateTo({ url: '/pages/product-detail/product-detail?id=' + event.currentTarget.dataset.id });
    },

    async addCart(event) {
        const id = event.currentTarget.dataset.id;
        wx.showLoading({ title: '加入中' });
        try {
            await api.addToCart(id, 1);
            wx.hideLoading();
            wx.showToast({ title: '已加入购物车', icon: 'success' });
        } catch (e) {
            wx.hideLoading();
            wx.showToast({ title: e.message || '加入失败', icon: 'none' });
        }
    }
});
