Page({
    data: {
        status: 'success',
        title: '提交成功',
        detail: ''
    },

    onLoad(options) {
        this.setData({
            status: options.status || 'success',
            title: decodeURIComponent(options.title || '提交成功'),
            detail: decodeURIComponent(options.detail || '')
        });
    },

    goHome() {
        wx.switchTab({ url: '/pages/index/index' });
    },

    goOrders() {
        wx.navigateTo({ url: '/pages/orders/orders' });
    }
});
