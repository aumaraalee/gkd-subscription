import { defineGkdApp } from '@gkd-kit/define';

// 移植自 gkd-kit/subscription 官方订阅：云闪付
export default defineGkdApp({
  id: 'com.unionpay',
  name: '云闪付',
  groups: [
    {
      key: 1,
      name: '更新弹窗',
      activityIds: ['com.unionpay.base.UPDialog'],
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          matches: '@[text="稍候再说"] + [text="立即更新"]',
        },
      ],
    },
    {
      key: 2,
      name: '支付完成界面广告卡片',
      activityIds: 'com.unionpay.activity.react.UPActivityReactNative',
      rules: [
        {
          key: 0,
          matches: '[id="bannerBox"] > @View[clickable=true] > [text="广告"]',
        },
        {
          key: 1,
          matches: '[text="关闭广告"]',
          preKeys: 0,
        },
      ],
    },
    {
      key: 9,
      name: '右侧悬浮广告',
      activityIds: ['com.unionpay.activity.UPActivityMain'],
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          matches:
            '[id="com.unionpay:id/frog_float"] >2 [id="com.unionpay:id/close_view"][visibleToUser=true]',
        },
      ],
    },
    {
      key: 14,
      name: '我的页面-广告弹窗',
      activityIds: 'com.unionpay.activity.UPActivityMain',
      actionMaximum: 1,
      rules: [
        {
          key: 0,
          matches:
            '[id="com.unionpay:id/container"] + [id="com.unionpay:id/image"][clickable=true]',
        },
      ],
    },
  ],
});
