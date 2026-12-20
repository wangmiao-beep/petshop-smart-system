// 统一接口层：所有页面只通过这里取数。
// 在线时请求真实 Spring Boot 后端；网络不可用时自动降级到本地演示数据，
// 保证应用卡/预览环境（无法访问 127.0.0.1:8080）也能完整演示所有功能。
const MOCK = require('./mock-data');

function clientId() {
    let id = wx.getStorageSync('petshopClientId');
    if (!id) {
        id = 'wx-' + Date.now() + '-' + Math.floor(Math.random() * 1000000);
        wx.setStorageSync('petshopClientId', id);
    }
    return id;
}

function baseUrl() {
    const app = getApp();
    return (app && app.globalData && app.globalData.apiBase) || 'http://127.0.0.1:8080/api';
}

// 是否强制演示模式：globalData.demoMode 或本地开关可手动开启
function demoMode() {
    const app = getApp();
    return !!(app && app.globalData && app.globalData.demoMode) || !!wx.getStorageSync('petshopDemoMode');
}

// ---------- 本地演示状态（持久化到 Storage，跨页面保持一致） ----------
const LS = {
    pets: 'demo_pets', cart: 'demo_cart', orders: 'demo_orders', bookings: 'demo_bookings'
};
function store(key, fallback) {
    const v = wx.getStorageSync(key);
    return v || fallback;
}
function save(key, val) { wx.setStorageSync(key, val); }
function nextId(list) { return list.reduce((m, x) => Math.max(m, Number(x.id) || 0), 0) + 1; }

function initDemoPets() {
    let pets = store(LS.pets, null);
    if (!pets) {
        pets = [{
            id: 1, name: '奶糖', petType: 'CAT', breed: '英国短毛猫', ageMonths: 18,
            coat: '长毛', weightKg: 4.2, notes: '性格温顺，掉毛期需要勤梳理',
            avatar: '/assets/cat_sticker_light.png', createdAt: '2026-12-01T10:00:00'
        }];
        save(LS.pets, pets);
    }
    return pets;
}

// ---------- 本地降级路由：按方法与路径返回与后端一致的数据 ----------
function methodPath(method, path) { return (method || 'GET').toUpperCase() + ' ' + path; }

function demoHandle(method, path, data) {
    const m = (method || 'GET').toUpperCase();
    const key = methodPath(m, path);

    // 登录
    if (key === 'POST /users/login') {
        let uid = wx.getStorageSync('petshopUserId');
        if (!uid) { uid = 3; save('petshopUserId', uid); save('petshopNickname', '爱宠人士'); }
        return Promise.resolve({ id: uid, nickname: wx.getStorageSync('petshopNickname') || '爱宠人士' });
    }
    if (key === 'GET /health') return Promise.resolve({ status: 'UP', service: 'petshop-backend (demo)' });

    // 目录
    if (key === 'GET /categories') return Promise.resolve(MOCK.categories);
    if (m === 'GET' && path === '/services') return Promise.resolve(MOCK.services);
    if (m === 'GET' && path.indexOf('/services/') === 0) {
        const id = Number(path.split('/')[2]);
        return Promise.resolve(MOCK.services.find(s => s.id === id) || MOCK.services[0]);
    }
    if (m === 'GET' && path === '/products') {
        let list = MOCK.products.slice();
        if (data && data.keyword) {
            const kw = String(data.keyword).toLowerCase();
            list = list.filter(p => (p.name + p.subtitle + p.tags).toLowerCase().indexOf(kw) >= 0);
        }
        if (data && data.categoryId && data.categoryId !== 'all') {
            list = list.filter(p => Number(p.categoryId) === Number(data.categoryId));
        }
        if (data && data.sort === 'sales') list.sort((a, b) => b.sales - a.sales);
        return Promise.resolve(list);
    }
    if (m === 'GET' && path.indexOf('/products/') === 0) {
        const id = Number(path.split('/')[2]);
        return Promise.resolve(MOCK.products.find(p => p.id === id) || MOCK.products[0]);
    }
    if (m === 'GET' && path === '/reviews') {
        const t = data && data.targetType;
        const list = t === 'SERVICE' ? MOCK.reviewsService : MOCK.reviewsProduct;
        return Promise.resolve(list);
    }
    if (key === 'GET /ai/hot-questions') return Promise.resolve(MOCK.hotQuestions);

    // 宠物档案
    if (key === 'GET /pets') return Promise.resolve(initDemoPets());
    if (m === 'GET' && path.indexOf('/pets/') === 0 && path.indexOf('/plan') < 0) {
        const id = Number(path.split('/')[2]);
        return Promise.resolve(initDemoPets().find(p => p.id === id) || initDemoPets()[0]);
    }
    if (key === 'POST /pets') {
        const pets = initDemoPets();
        const pet = Object.assign({ id: nextId(pets), avatar: '/assets/paw.png', createdAt: new Date().toISOString() }, data || {});
        pets.push(pet); save(LS.pets, pets);
        return Promise.resolve(pet);
    }
    // 护理计划：根据宠物档案动态生成
    if (m === 'GET' && /\/pets\/\d+\/plan/.test(path)) {
        const id = Number(path.split('/')[2]);
        const pet = initDemoPets().find(p => p.id === id) || initDemoPets()[0];
        const long = pet && String(pet.coat || '').indexOf('长毛') >= 0;
        const cat = pet && pet.petType === 'CAT';
        const steps = [
            { step: 1, title: '梳毛 open', desc: long ? '长毛易打结，建议每天梳毛 1 次' : '每周梳毛 2-3 次，换毛期增加频率' },
            { step: 2, title: '清洁洗护', desc: cat ? '选用猫咪专用低敏洗护，水温 38℃ 左右' : '温和洗护，注意耳道与趾缝清洁' },
            { step: 3, title: '指甲修剪', desc: '每 2-3 周修剪一次，避免过长勾挠' }
        ];
        return Promise.resolve({ summary: (pet ? pet.name : '宝贝') + '的护理计划', steps });
    }

    // 购物车
    if (key === 'GET /cart') {
        const cart = store(LS.cart, []);
        return Promise.resolve(cart.map(c => {
            const p = MOCK.products.find(x => x.id === Number(c.productId)) || MOCK.products[0];
            return { id: c.id, productId: c.productId, quantity: c.quantity, selected: c.selected !== false, product: p };
        }));
    }
    if (key === 'POST /cart') {
        const cart = store(LS.cart, []);
        const pid = Number(data.productId), qty = Number(data.quantity || 1);
        const exist = cart.find(c => Number(c.productId) === pid);
        if (exist) exist.quantity += qty;
        else cart.push({ id: nextId(cart), productId: pid, quantity: qty, selected: true });
        save(LS.cart, cart);
        return Promise.resolve({ id: nextId(cart), productId: pid, quantity: qty });
    }
    if (m === 'PUT' && path.indexOf('/cart/') === 0) {
        const id = Number(path.split('/')[2]);
        const cart = store(LS.cart, []);
        const item = cart.find(c => Number(c.id) === id);
        if (item) Object.assign(item, data || {});
        save(LS.cart, cart); return Promise.resolve(item);
    }
    if (m === 'DELETE' && path.indexOf('/cart/') === 0) {
        const id = Number(path.split('/')[2]);
        let cart = store(LS.cart, []);
        cart = cart.filter(c => Number(c.id) !== id);
        save(LS.cart, cart); return Promise.resolve(true);
    }

    // 订单
    if (key === 'GET /orders') return Promise.resolve(store(LS.orders, []));
    if (m === 'GET' && path.indexOf('/orders/') === 0) {
        const no = path.split('/')[2];
        return Promise.resolve(store(LS.orders, []).find(o => o.orderNo === no) || null);
    }
    if (key === 'POST /orders') {
        const cart = store(LS.cart, []);
        const selected = cart.filter(c => c.selected !== false);
        let total = 0;
        const items = selected.map(c => {
            const p = MOCK.products.find(x => x.id === Number(c.productId)) || MOCK.products[0];
            total += Number(p.price) * c.quantity;
            return { productId: c.productId, quantity: c.quantity, price: p.price, name: p.name, image: p.image };
        });
        const order = Object.assign({
            id: Date.now(), orderNo: 'PS' + Date.now(), totalAmount: Math.round(total * 100) / 100,
            status: '待处理', items, createdAt: new Date().toISOString()
        }, data || {});
        const orders = store(LS.orders, []); orders.unshift(order); save(LS.orders, orders);
        save(LS.cart, cart.filter(c => c.selected === false));
        return Promise.resolve(order);
    }

    // 预约
    if (key === 'GET /bookings') return Promise.resolve(store(LS.bookings, []));
    if (key === 'POST /bookings') {
        const svc = MOCK.services.find(s => s.id === Number(data && data.serviceId)) || MOCK.services[0];
        const booking = Object.assign({
            id: Date.now(), orderNo: 'BK' + Date.now(), status: '预约成功',
            serviceName: svc.name, image: svc.image, price: svc.price, createdAt: new Date().toISOString()
        }, data || {});
        const list = store(LS.bookings, []); list.unshift(booking); save(LS.bookings, list);
        return Promise.resolve(booking);
    }

    // AI 推荐：根据宠物档案做一个可解释的轻量降级
    if (key === 'POST /ai/recommend') {
        const pets = initDemoPets();
        const pet = pets[0];
        let list = MOCK.recommend.slice();
        if (pet) {
            list = list.map(r => Object.assign({}, r, {
                reason: r.reason + '（结合' + pet.name + '的档案）'
            }));
        }
        return Promise.resolve(list);
    }
    // AI 问答：关键词匹配演示数据，结合宠物档案
    if (key === 'POST /ai/consult') {
        const q = String((data && data.question) || '');
        const pets = initDemoPets();
        const pet = pets[0];
        let answer = MOCK.consult.answer;
        if (/掉毛|浮毛/.test(q)) {
            answer = '掉毛期建议每天梳毛 1 次，配合去浮毛梳与长毛护毛素；若伴随皮肤红肿请及时就医。';
        } else if (/洗澡|幼犬/.test(q)) {
            answer = '幼犬满 3 月龄且完成疫苗后再洗澡，水温 38℃ 左右，洗后及时吹干，避免着凉。';
        } else if (/指甲/.test(q)) {
            answer = '猫咪指甲建议每 2-3 周修剪一次，只剪透明尖端，避免剪到血线。';
        } else if (/打结|长毛/.test(q)) {
            answer = '长毛猫建议每天梳毛，打结处用开结梳慢慢梳开，切勿硬扯；严重时可到店护理。';
        }
        if (pet) answer += '\n结合' + pet.name + '的情况（' + (pet.breed || pet.petType) + '，' + pet.ageMonths + ' 月龄），建议按需调整频率。';
        return Promise.resolve({
            answer,
            related: MOCK.consult.related || null,
            suggestions: MOCK.consult.suggestions || []
        });
    }

    return Promise.reject(new Error('演示模式暂不支持该操作：' + key));
}

function request(path, options) {
    const opts = options || {};
    const method = opts.method || 'GET';
    if (demoMode()) return demoHandle(method, path, opts.data);

    return new Promise((resolve) => {
        function fallback() {
            // 服务不可达：自动切换到演示数据，保证功能可用
            save('petshopDemoMode', 1);
            demoHandle(method, path, opts.data).then(resolve, function (e) { resolve(null); });
        }
        wx.request({
            url: baseUrl() + path,
            method,
            data: opts.data || {},
            header: {
                'Content-Type': 'application/json',
                'X-Client-Id': clientId(),
                'X-User-Id': wx.getStorageSync('petshopUserId') || ''
            },
            timeout: 8000,
            success(res) {
                if (res.statusCode >= 200 && res.statusCode < 300 && res.data && res.data.code === 0) {
                    resolve(res.data.data);
                } else {
                    fallback();
                }
            },
            fail: fallback
        });
    });
}

// 手动重连后端：清除演示模式开关，下次请求会重新尝试真实服务
function resetDemo() {
    wx.removeStorageSync('petshopDemoMode');
}

let initPromise = null;
function initUser() {
    if (wx.getStorageSync('petshopUserId')) return Promise.resolve();
    if (!initPromise) {
        initPromise = request('/users/login', { method: 'POST', data: { clientId: clientId() } })
            .then(user => {
                wx.setStorageSync('petshopUserId', user.id);
                wx.setStorageSync('petshopNickname', user.nickname);
            })
            .finally(() => { initPromise = null; });
    }
    return initPromise;
}
function withUser(fn) { return initUser().then(fn); }

module.exports = {
    request, initUser, resetDemo,
    health: () => request('/health'),
    categories: () => request('/categories'),
    services: (params) => request('/services', { data: params || {} }),
    service: (id) => request('/services/' + id),
    products: (params) => request('/products', { data: params || {} }),
    product: (id) => request('/products/' + id),
    reviews: (targetType, targetId) => request('/reviews', { data: { targetType, targetId } }),
    pets: () => withUser(() => request('/pets')),
    pet: (id) => request('/pets/' + id),
    createPet: (data) => withUser(() => request('/pets', { method: 'POST', data })),
    carePlan: (id) => withUser(() => request('/pets/' + id + '/plan')),
    cart: () => withUser(() => request('/cart')),
    addToCart: (productId, quantity) => withUser(() => request('/cart', { method: 'POST', data: { productId, quantity: quantity || 1 } })),
    updateCart: (id, data) => withUser(() => request('/cart/' + id, { method: 'PUT', data })),
    removeCart: (id) => withUser(() => request('/cart/' + id, { method: 'DELETE' })),
    createOrder: (data) => withUser(() => request('/orders', { method: 'POST', data })),
    createBooking: (data) => withUser(() => request('/bookings', { method: 'POST', data })),
    bookings: () => withUser(() => request('/bookings')),
    orders: () => withUser(() => request('/orders')),
    order: (orderNo) => withUser(() => request('/orders/' + orderNo)),
    recommend: (data) => withUser(() => request('/ai/recommend', { method: 'POST', data: data || {} })),
    consult: (question, petId) => withUser(() => request('/ai/consult', { method: 'POST', data: { question, petId } })),
    hotQuestions: () => request('/ai/hot-questions')
};
