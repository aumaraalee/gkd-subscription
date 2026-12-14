import { defineGkdApp } from '@gkd-kit/define';

// 淘宝开屏广告：用 id 关闭，全局「跳过」文本规则抓不到，单独处理
export default defineGkdApp({
  id: 'com.taobao.taobao',
  name: '淘宝',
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
      rules: '[id="com.taobao.taobao:id/close"]',
    },
  ],
});
