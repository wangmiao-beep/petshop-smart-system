const api = require('../../utils/api');

Page({
    data: {
        nickname: '宠友',
        petCount: 0,
        orderCount: 0,
        apiBase: '',
        demoActive: false
    },

    onLoad() {
        const app = getApp();
        this.setData({
            nickname: wx.getStorageSync('petshopNickname') || '宠友',
            apiBase: app.globalData.apiBase,
            demoActive: !!wx.getStorageSync('petshopDemoMode')
        });
    },

    async onShow() {
        try {
            const [pets, orders] = await Promise.all([api.pets(), api.orders()]);
            this.setData({ petCount: pets.length, orderCount: orders.length });
        } catch (e) {}
    },

    go(event) {
        wx.navigateTo({ url: event.currentTarget.dataset.path });
    },

    reconnect() {
        api.resetDemo();
        wx.showToast({ title: '已重连，正在重试后端', icon: 'none' });
        this.setData({ demoActive: false });
        this.onShow();
    }
});
