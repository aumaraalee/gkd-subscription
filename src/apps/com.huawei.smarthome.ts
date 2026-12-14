import { defineGkdApp } from '@gkd-kit/define';

// 移植自 gkd-kit/subscription 官方订阅：智慧生活
export default defineGkdApp({
  id: 'com.huawei.smarthome',
  name: '智慧生活',
  groups: [
    {
      key: 1,
      name: '更新弹窗',
      activityIds: 'com.huawei.android.launcher.unihome.UniHomeLauncher',
      rules: [
        { key: undefined, matches: '@[text="以后再说"] +2 [text="立即更新"]' },
      ],
    },
  ],
});
