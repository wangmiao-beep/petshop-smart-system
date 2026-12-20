const api = require('../../utils/api');

Page({
    data: { state: 'loading', error: '', orders: [], bookings: [] },

    onShow() {
        this.load();
    },

    async load() {
        this.setData({ state: 'loading', error: '' });
        try {
            const [orders, bookings] = await Promise.all([api.orders(), api.bookings()]);
            this.setData({ state: 'ready', orders, bookings });
        } catch (e) {
            this.setData({ state: 'error', error: e.message || '加载失败' });
        }
    }
});
