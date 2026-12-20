const api = require('../../utils/api');

Page({
    data: {
        state: 'loading',
        error: '',
        cartItems: [],
        total: '0.00',
        form: { receiver: '', phone: '', address: '' },
        formError: '',
        submitting: false
    },

    onShow() {
        this.load();
    },

    async load() {
        this.setData({ state: 'loading', error: '' });
        try {
            const cartItems = await api.cart();
            this.setData({ state: 'ready', cartItems });
            this.calcTotal();
        } catch (e) {
            this.setData({ state: 'error', error: e.message || '加载失败' });
        }
    },

    calcTotal() {
        let total = 0;
        for (const item of this.data.cartItems) {
            if (item.selected && item.product) total += Number(item.product.price) * item.quantity;
        }
        this.setData({ total: total.toFixed(2) });
    },

    async toggleSelect(event) {
        const id = event.currentTarget.dataset.id;
        const selected = event.currentTarget.dataset.selected ? 0 : 1;
        try {
            await api.updateCart(id, { selected });
            this.load();
        } catch (e) {
            wx.showToast({ title: e.message || '操作失败', icon: 'none' });
        }
    },

    async changeQty(event) {
        const id = event.currentTarget.dataset.id;
        const qty = Number(event.currentTarget.dataset.qty) + Number(event.currentTarget.dataset.step);
        if (qty < 1) return;
        try {
            await api.updateCart(id, { quantity: qty });
            this.load();
        } catch (e) {
            wx.showToast({ title: e.message || '操作失败', icon: 'none' });
        }
    },

    async remove(event) {
        try {
            await api.removeCart(event.currentTarget.dataset.id);
            this.load();
        } catch (e) {
            wx.showToast({ title: e.message || '删除失败', icon: 'none' });
        }
    },

    onInput(event) {
        const form = Object.assign({}, this.data.form);
        form[event.currentTarget.dataset.field] = event.detail.value;
        this.setData({ form, formError: '' });
    },

    async checkout() {
        const f = this.data.form;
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
            const order = await api.createOrder(f);
            wx.redirectTo({
                url: '/pages/result/result?status=success&title=订单提交成功&detail=' +
                    encodeURIComponent('订单号 ' + order.orderNo + '，合计 ¥' + order.totalAmount)
            });
        } catch (e) {
            wx.showToast({ title: e.message || '提交失败', icon: 'none' });
        } finally {
            this.setData({ submitting: false });
        }
    },

    goProducts() {
        wx.switchTab({ url: '/pages/products/products' });
    }
});
