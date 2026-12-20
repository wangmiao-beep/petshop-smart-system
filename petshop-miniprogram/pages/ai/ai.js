const api = require('../../utils/api');

Page({
    data: {
        currentPet: null,
        petId: null,
        question: '',
        hotQuestions: [],
        suggestions: [],
        answer: '',
        matchedText: '',
        related: null,
        asking: false,
        error: ''
    },

    async onLoad(options) {
        try {
            const hotQuestions = await api.hotQuestions();
            this.setData({ hotQuestions });
        } catch (e) {}
        try {
            const pets = await api.pets();
            const petId = options.petId ? Number(options.petId) : (pets.length ? pets[0].id : null);
            const currentPet = pets.filter(p => p.id === petId)[0] || null;
            this.setData({ petId, currentPet });
        } catch (e) {}
    },

    onInput(event) {
        this.setData({ question: event.detail.value, error: '' });
    },

    pickQuestion(event) {
        this.setData({ question: event.currentTarget.dataset.q });
        this.ask();
    },

    async ask() {
        const question = this.data.question.trim();
        if (!question) {
            wx.showToast({ title: '请输入问题', icon: 'none' });
            return;
        }
        this.setData({ asking: true, error: '', answer: '', related: null });
        try {
            const result = await api.consult(question, this.data.petId);
            this.setData({
                asking: false,
                answer: result.answer,
                matchedText: (result.matched || []).join('、'),
                related: result.related,
                suggestions: result.suggestions || []
            });
        } catch (e) {
            this.setData({ asking: false, error: e.message || '查询失败' });
        }
    },

    goRelated(event) {
        const type = event.currentTarget.dataset.type;
        const id = event.currentTarget.dataset.id;
        const url = type === 'PRODUCT'
            ? '/pages/product-detail/product-detail?id=' + id
            : '/pages/booking/booking?id=' + id;
        wx.navigateTo({ url });
    }
});
