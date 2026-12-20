Component({
    properties: {
        title: { type: String, value: '' },
        showBack: { type: Boolean, value: false },
        showDots: { type: Boolean, value: false },
        variant: { type: String, value: 'light' }
    },
    data: {
        statusBarHeight: 20
    },
    attached() {
        let info = {};
        try {
            if (wx.getWindowInfo) info = wx.getWindowInfo();
            else info = wx.getSystemInfoSync();
        } catch (e) {}
        this.setData({ statusBarHeight: info.statusBarHeight || 20 });
    },
    methods: {
        onBack() {
            const pages = getCurrentPages();
            if (pages.length > 1) wx.navigateBack();
            else wx.switchTab({ url: '/pages/index/index' });
        }
    }
});
