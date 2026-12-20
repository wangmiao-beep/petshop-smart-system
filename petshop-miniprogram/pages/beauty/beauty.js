const api = require('../../utils/api');

Page({
    data: {
        state: 'loading',
        error: '',
        activeTab: 0,
        services: [],
        visibleServices: []
    },

    onLoad() {
        this.load();
    },

    async load() {
        this.setData({ state: 'loading', error: '' });
        try {
            const services = await api.services({});
            this.setData({ state: 'ready', services });
            this.applyTab();
        } catch (e) {
            this.setData({ state: 'error', error: e.message || '加载失败' });
        }
    },

    switchTab(event) {
        const index = Number(event.currentTarget.dataset.index);
        this.setData({ activeTab: index });
        this.applyTab();
    },

    applyTab() {
        const tab = this.data.activeTab;
        let list = this.data.services;
        if (tab === 1) list = list.filter(s => s.petType === 'CAT' || s.petType === 'ALL');
        if (tab === 2) list = list.filter(s => s.petType === 'DOG');
        this.setData({ visibleServices: list });
    },

    goBooking(event) {
        wx.navigateTo({ url: '/pages/booking/booking?id=' + event.currentTarget.dataset.id });
    }
});
