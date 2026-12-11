import { defineGkdApp } from '@gkd-kit/define';

// 淘宝开屏广告：用 id 关闭，全局「跳过」文本规则抓不到，单独处理
export default defineGkdApp({
  id: 'com.taobao.taobao',
  name: '淘宝',
  groups: [
    {
      key: 0,
      name: '开屏广告',
      quickFind: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: '[id="com.taobao.taobao:id/close"]',
    },
  ],
});
