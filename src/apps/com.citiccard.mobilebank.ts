import { defineGkdApp } from '@gkd-kit/define';

// 移植自 gkd-kit/subscription 官方订阅：动卡空间
export default defineGkdApp({
  id: 'com.citiccard.mobilebank',
  name: '动卡空间',
  groups: [
    {
      key: 0,
      name: '开屏广告',
      activityIds: ['com.citiccard.mobilebankapp.WelcomeActivity'],
      rules: [
        {
          key: 0,
          matches: '[id="com.citiccard.mobilebank:id/btn_skip"]',
        },
        {
          key: 1,
          matches: '[id="com.citiccard.mobilebank:id/jump"]',
        },
      ],
    },
    {
      key: 1,
      name: '广告弹窗',
      activityIds: [
        'com.citiccard.mobilebank.card.activity.BillDetailHomeActivity',
      ],
      rules: [
        {
          key: 0,
          matches: '[id="com.citiccard.mobilebank:id/iv_bill_home_cancel"]',
        },
      ],
    },
  ],
});
