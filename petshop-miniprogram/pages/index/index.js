const api = require('../../utils/api');

Page({
    data: {
        state: 'loading',
        error: '',
        notice: '',
        recommendations: [],
        products: [],
        quickEntries: [
            { label: '洗护服务', icon: '/assets/pet_icon_1.png', path: '/pages/services/services' },
            { label: '猫咪美容', icon: '/assets/pet_icon_2.png', path: '/pages/beauty/beauty' },
            { label: '萌宠分类', icon: '/assets/pet_icon_3.png', path: '/pages/pets/pets' },
            { label: '用品分类', icon: '/assets/pet_icon_6.png', path: '/pages/products/products' },
            { label: '智能顾问', icon: '/assets/pet_icon_8.png', path: '/pages/ai/ai' }
        ]
    },

    onLoad() {
        this.load();
    },

    async load() {
        this.setData({ state: 'loading', error: '' });
        try {
            const [services, products, recommendations] = await Promise.all([
                api.services({}),
                api.products({ sort: 'sales' }),
                api.recommend({ scene: 'HOME' })
            ]);
            this.setData({
                state: 'ready',
                products: products.slice(0, 4),
                recommendations: recommendations.slice(0, 4),
                notice: services.length > 0
                    ? '门店当前可预约 ' + services.length + ' 项洗护美容服务'
                    : ''
            });
        } catch (e) {
            this.setData({ state: 'error', error: e.message || '加载失败' });
        }
    },

    onSearch(event) {
        const keyword = (event.detail.value || '').trim();
        if (!keyword) {
            wx.showToast({ title: '请输入关键词', icon: 'none' });
            return;
        }
        wx.navigateTo({ url: '/pages/products/products?keyword=' + encodeURIComponent(keyword) });
    },

    goQuick(event) {
        const path = event.currentTarget.dataset.path;
        if (path === '/pages/products/products') wx.switchTab({ url: path });
        else wx.navigateTo({ url: path });
    },

    goProduct(event) {
        wx.navigateTo({ url: '/pages/product-detail/product-detail?id=' + event.currentTarget.dataset.id });
    },

    goRec(event) {
        const type = event.currentTarget.dataset.type;
        const id = event.currentTarget.dataset.id;
        const url = type === 'PRODUCT'
            ? '/pages/product-detail/product-detail?id=' + id
            : '/pages/booking/booking?id=' + id;
        wx.navigateTo({ url });
    },

    goAllProducts() {
        wx.switchTab({ url: '/pages/products/products' });
    },

    goAi() {
        wx.navigateTo({ url: '/pages/ai/ai' });
    }
});
