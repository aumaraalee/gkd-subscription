import { defineGkdApp } from '@gkd-kit/define';

// 铁路12306：官方订阅未收录，用通用「跳过」匹配
export default defineGkdApp({
  id: 'com.MobileTicket',
  name: '铁路12306',
  groups: [
    {
      key: 0,
      name: '开屏广告',
      matchTime: 15000,
      forcedTime: 10000,
      matchRoot: true,
      priorityTime: 5000,
      actionMaximum: 2,
      actionCd: 500,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          matches: '[text*="跳过"][text.length<=10][visibleToUser=true]',
        },
        {
          key: 1,
          matches: '[id$="tt_splash_skip_btn"]',
        },
      ],
    },
  ],
});
