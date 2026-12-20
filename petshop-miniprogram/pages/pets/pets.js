const api = require('../../utils/api');

Page({
    data: {
        state: 'loading',
        error: '',
        activeType: 'ALL',
        petTypes: [
            { type: 'ALL', label: '全部', icon: '/assets/pet_icon_6.png' },
            { type: 'CAT', label: '猫咪', icon: '/assets/pet_icon_1.png' },
            { type: 'DOG', label: '狗狗', icon: '/assets/pet_icon_3.png' },
            { type: 'OTHER', label: '小宠', icon: '/assets/pet_icon_7.png' }
        ],
        pets: [],
        visiblePets: []
    },

    onLoad() {
        this.load();
    },

    async load() {
        this.setData({ state: 'loading', error: '' });
        try {
            const pets = await api.pets();
            this.setData({ state: 'ready', pets });
            this.applyType();
        } catch (e) {
            this.setData({ state: 'error', error: e.message || '加载失败' });
        }
    },

    switchType(event) {
        this.setData({ activeType: event.currentTarget.dataset.type });
        this.applyType();
    },

    applyType() {
        const type = this.data.activeType;
        const list = type === 'ALL' ? this.data.pets : this.data.pets.filter(p => p.petType === type);
        this.setData({ visiblePets: list });
    },

    goProfile(event) {
        wx.navigateTo({ url: '/pages/pet-profile/pet-profile?id=' + event.currentTarget.dataset.id });
    },

    goAdd() {
        wx.navigateTo({ url: '/pages/pet-form/pet-form' });
    },

    goAi() {
        wx.navigateTo({ url: '/pages/ai/ai' });
    }
});
