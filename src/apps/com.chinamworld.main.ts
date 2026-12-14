import { defineGkdApp } from '@gkd-kit/define';

// 移植自 gkd-kit/subscription 官方订阅：中国建设银行
export default defineGkdApp({
  id: 'com.chinamworld.main',
  name: '中国建设银行',
  groups: [
    {
      key: 1,
      name: '我的页面-广告弹窗',
      activityIds: 'com.ccb.start.view.startdialog.StartDialogActivity',
      rules: [
        {
          key: 0,
          matches:
            '[id="com.chinamworld.main:id/indicator_container_container"] + [id="com.chinamworld.main:id/close"]',
        },
      ],
    },
  ],
});
