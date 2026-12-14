import { defineGkdApp } from '@gkd-kit/define';

// 移植自 gkd-kit/subscription 官方订阅：钉钉
export default defineGkdApp({
  id: 'com.alibaba.android.rimet',
  name: '钉钉',
  groups: [
    {
      key: 4,
      name: '版本更新弹窗',
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          matches: '@Button[text*="暂不更新"] + Button[text*="更新"]',
        },
        {
          key: 1,
          matches:
            'TextView[id="com.alibaba.android.rimet:id/dialog_close_button"]',
        },
      ],
    },
  ],
});
