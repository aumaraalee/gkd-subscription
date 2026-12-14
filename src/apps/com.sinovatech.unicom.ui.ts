import { defineGkdApp } from '@gkd-kit/define';

// 移植自 gkd-kit/subscription 官方订阅：中国联通
export default defineGkdApp({
  id: 'com.sinovatech.unicom.ui',
  name: '中国联通',
  groups: [
    {
      key: 3,
      name: '弹窗广告',
      rules: [
        {
          key: 0,
          name: '首页弹窗',
          activityIds: 'com.sinovatech.unicom.basic.ui.activity.MainActivity',
          matches:
            '[text="首页弹窗"] >n View + TextView + Image[clickable=true]',
        },
      ],
    },
    {
      key: 4,
      name: '局部广告-首页右下角卡片悬浮窗',
      desc: '点击X',
      rules: [
        {
          key: 0,
          activityIds: 'com.sinovatech.unicom.basic.ui.activity.MainActivity',
          matches: '[id="com.sinovatech.unicom.ui:id/home_xuanfu_close"]',
        },
      ],
    },
  ],
});
