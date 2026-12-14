import { defineGkdApp } from '@gkd-kit/define';

// 移植自 gkd-kit/subscription 官方订阅：QQ邮箱
export default defineGkdApp({
  id: 'com.tencent.androidqqmail',
  name: 'QQ邮箱',
  groups: [
    {
      key: 0,
      name: '开屏广告',
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          matches:
            'RelativeLayout[childCount=3] > ImageView + @ImageView[clickable=true][visibleToUser=true] + FrameLayout[childCount>0]',
        },
      ],
    },
    {
      key: 1,
      name: '列表卡片广告',
      activityIds: 'com.tencent.qqmail.fragment.base.MailFragmentActivity',
      rules: [
        {
          key: 0,
          name: '英文版邮箱广告-点击Ads',
          matches: ['[id="com.tencent.androidqqmail:id/advertise_view_ad"]'],
        },
        {
          key: 1,
          name: '英文版邮箱广告-点击Not interested',
          matches: '@FrameLayout > TextView[text="Not interested"]',
          preKeys: [0],
        },
        {
          key: 2,
          name: '点击[广告]',
          matches:
            'LinearLayout > TextView + @LinearLayout[id!=null][clickable=true] > [text="广告"]',
        },
        {
          key: 9,
          name: '点击[不感兴趣]',
          matches:
            '[text="赞助商提供的广告"] < FrameLayout + @FrameLayout > [text="不感兴趣"]',
          preKeys: [0, 1],
        },
      ],
    },
  ],
});
