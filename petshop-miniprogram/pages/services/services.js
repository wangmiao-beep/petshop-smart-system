const api = require('../../utils/api');

Page({
    data: {
        state: 'loading',
        error: '',
        services: [],
        reviews: []
    },

    onLoad() {
        this.load();
    },

    async load() {
        this.setData({ state: 'loading', error: '' });
        try {
            const services = await api.services({});
            const reviews = services.length > 0
                ? await api.reviews('SERVICE', services[0].id)
                : [];
            this.setData({ state: 'ready', services, reviews });
        } catch (e) {
            this.setData({ state: 'error', error: e.message || '加载失败' });
        }
    },

    goBooking(event) {
        wx.navigateTo({ url: '/pages/booking/booking?id=' + event.currentTarget.dataset.id });
    },

    goFirstBooking() {
        if (!this.data.services.length) {
            wx.showToast({ title: '暂无可预约服务', icon: 'none' });
            return;
        }
        wx.navigateTo({ url: '/pages/booking/booking?id=' + this.data.services[0].id });
    }
});
