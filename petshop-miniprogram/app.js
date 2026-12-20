try {
  require('@tencent-ai/workbuddy-analytics').init({ applicationId: '__WORKBUDDY_APPLICATION_ID__' });
} catch (_) {}

App({
    globalData: {
        appName: '宠物生活馆',
        // 部署时改成后端服务器地址；手机真机调试请改成电脑局域网 IP
        apiBase: 'http://127.0.0.1:8080/api'
    },
    onLaunch() {
        try {
            require('./utils/api').initUser().catch(() => {});
        } catch (_) {}
    }
});
