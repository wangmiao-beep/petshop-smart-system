const api = require('../../utils/api');

Page({
    data: {
        state: 'loading',
        error: '',
        serviceId: 0,
        service: {},
        pets: [],
        petNames: ['暂不选择'],
        petIds: [0],
        petIndex: 0,
        form: { appointmentTime: '', receiver: '', phone: '' },
        formError: '',
        submitting: false
    },

    onLoad(options) {
        this.setData({ serviceId: options.id });
        this.load();
    },

    async load() {
        this.setData({ state: 'loading', error: '' });
        try {
            const service = await api.service(this.data.serviceId);
            let pets = [];
            try { pets = await api.pets(); } catch (e) {}
            this.setData({
                state: 'ready',
                service,
                pets,
                petNames: ['暂不选择'].concat(pets.map(p => p.name)),
                petIds: [0].concat(pets.map(p => p.id))
            });
        } catch (e) {
            this.setData({ state: 'error', error: e.message || '加载失败' });
        }
    },

    onPetChange(event) {
        this.setData({ petIndex: Number(event.detail.value) });
    },

    onInput(event) {
        const form = Object.assign({}, this.data.form);
        form[event.currentTarget.dataset.field] = event.detail.value;
        this.setData({ form, formError: '' });
    },

    async submit() {
        const f = this.data.form;
        if (!f.appointmentTime.trim()) {
            this.setData({ formError: '请填写到店时间' });
            return;
        }
        if (!f.receiver.trim()) {
            this.setData({ formError: '请填写联系人' });
            return;
        }
        if (!/^1[3-9]\d{9}$/.test(f.phone)) {
            this.setData({ formError: '请填写正确的手机号' });
            return;
        }
        this.setData({ submitting: true, formError: '' });
        try {
            const booking = await api.createBooking({
                serviceId: Number(this.data.serviceId),
                petId: this.data.petIds[this.data.petIndex],
                appointmentTime: f.appointmentTime.trim(),
                receiver: f.receiver.trim(),
                phone: f.phone
            });
            wx.redirectTo({
                url: '/pages/result/result?status=success&title=预约提交成功&detail=' +
                    encodeURIComponent('预约单号 ' + booking.orderNo + '，' + booking.serviceName + ' · ' + f.appointmentTime)
            });
        } catch (e) {
            wx.showToast({ title: e.message || '提交失败', icon: 'none' });
        } finally {
            this.setData({ submitting: false });
        }
    }
});
