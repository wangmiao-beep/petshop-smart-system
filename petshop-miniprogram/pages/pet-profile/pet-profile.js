const api = require('../../utils/api');

Page({
    data: {
        state: 'loading',
        error: '',
        petId: 0,
        pet: {},
        plan: { summary: '', steps: [] }
    },

    onLoad(options) {
        this.setData({ petId: options.id });
        this.load();
    },

    async load() {
        this.setData({ state: 'loading', error: '' });
        try {
            const [pet, plan] = await Promise.all([
                api.pet(this.data.petId),
                api.carePlan(this.data.petId)
            ]);
            this.setData({ state: 'ready', pet, plan });
        } catch (e) {
            this.setData({ state: 'error', error: e.message || '加载失败' });
        }
    },

    goConsult() {
        wx.navigateTo({ url: '/pages/ai/ai?petId=' + this.data.petId });
    }
});
