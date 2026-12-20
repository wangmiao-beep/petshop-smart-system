const api = require('../../utils/api');

Page({
    data: {
        form: { name: '', breed: '', ageMonths: '', weightKg: '', notes: '' },
        errors: {},
        typeOptions: ['CAT', 'DOG', 'OTHER'],
        typeLabels: ['猫咪', '狗狗', '小宠'],
        typeIndex: 0,
        coatOptions: ['短毛', '长毛', '卷毛'],
        coatIndex: 0,
        submitting: false
    },

    onInput(event) {
        const field = event.currentTarget.dataset.field;
        const form = Object.assign({}, this.data.form);
        form[field] = event.detail.value;
        const errors = Object.assign({}, this.data.errors);
        errors[field] = '';
        this.setData({ form, errors });
    },

    onTypeChange(event) {
        this.setData({ typeIndex: Number(event.detail.value) });
    },

    onCoatChange(event) {
        this.setData({ coatIndex: Number(event.detail.value) });
    },

    validate() {
        const f = this.data.form;
        const errors = {};
        if (!f.name.trim()) errors.name = '请填写宠物昵称';
        if (!f.breed.trim()) errors.breed = '请填写品种';
        const age = Number(f.ageMonths);
        if (!f.ageMonths || isNaN(age) || age < 0 || age > 300) errors.ageMonths = '请填写 0 至 300 之间的月龄';
        if (f.weightKg && (isNaN(Number(f.weightKg)) || Number(f.weightKg) < 0)) errors.weightKg = '体重格式不正确';
        this.setData({ errors });
        return Object.keys(errors).length === 0;
    },

    async submit() {
        if (!this.validate()) return;
        this.setData({ submitting: true });
        try {
            const data = {
                name: this.data.form.name.trim(),
                breed: this.data.form.breed.trim(),
                petType: this.data.typeOptions[this.data.typeIndex],
                ageMonths: Number(this.data.form.ageMonths),
                coat: this.data.coatOptions[this.data.coatIndex],
                weightKg: this.data.form.weightKg ? Number(this.data.form.weightKg) : 0,
                notes: this.data.form.notes.trim()
            };
            const pet = await api.createPet(data);
            wx.redirectTo({
                url: '/pages/result/result?status=success&title=档案已保存&detail=' +
                    encodeURIComponent('已为 ' + pet.name + ' 建立护理档案，可获得个性化推荐。')
            });
        } catch (e) {
            wx.showToast({ title: e.message || '保存失败', icon: 'none' });
        } finally {
            this.setData({ submitting: false });
        }
    }
});
