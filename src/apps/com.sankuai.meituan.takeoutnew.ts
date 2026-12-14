import { defineGkdApp } from '@gkd-kit/define';

// 移植自 gkd-kit/subscription 官方订阅：美团外卖
export default defineGkdApp({
  id: 'com.sankuai.meituan.takeoutnew',
  name: '美团外卖',
  groups: [
    {
      key: 1,
      name: '更新弹窗',
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          matches:
            '[id="com.sankuai.meituan.takeoutnew:id/wm_upgrade_force_cancel"]',
        },
      ],
    },
    {
      key: 2,
      name: '关闭美食广告弹窗',
      activityIds: 'com.sankuai.waimai.platform.mach.dialog.DynamicDialog',
      rules: [
        {
          key: 0,
          matches: '@[desc="关闭"][clickable=true] > ImageView',
        },
      ],
    },
    {
      key: 3,
      name: '付款后广告弹窗',
      activityIds:
        'com.sankuai.waimai.bussiness.order.detail.WMOrderDetailActivity',
      rules: [
        {
          key: 0,
          name: '美团买药弹窗-点击[暂时放弃]',
          matches:
            '[text="送亲友"] <2 FrameLayout[childCount=2] > [text="暂时放弃"][clickable=true]',
        },
        {
          key: 1,
          name: '领取外卖神卷-点击底部【x】',
          matches:
            '@ImageView[clickable=true] - FrameLayout > FrameLayout > FrameLayout TextView[text="点我领取"]',
        },
      ],
    },
  ],
});
