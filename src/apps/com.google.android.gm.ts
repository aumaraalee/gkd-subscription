import { defineGkdApp } from '@gkd-kit/define';

// 移植自 gkd-kit/subscription 官方订阅：Gmail
export default defineGkdApp({
  id: 'com.google.android.gm',
  name: 'Gmail',
  groups: [
    {
      key: 2,
      name: '信息流广告',
      rules: [
        {
          key: -1,
          name: '点击广告扩展-1',
          matches:
            '[id="com.google.android.gm:id/button_chip_ad_teaser_info_icon"]',
        },
        {
          key: 0,
          name: '点击广告扩展-2',
          matches: '[id="com.google.android.gm:id/basic_ad_teaser_info_icon"]',
        },
        {
          key: 1,
          name: '广告中心-点击屏蔽',
          matches: 'Button[text="屏蔽此广告"||text^="Block"]',
          preKeys: [-1, 0],
        },
        {
          key: 2,
          name: '点击继续确认屏蔽',
          matches: 'Button[text="继续"||text="Continue"]',
          preKeys: 1,
        },
        {
          key: 3,
          name: '关闭弹窗',
          matches: '[id="com.google.android.gm:id/my_ad_center_close_icon"]',
          preKeys: 2,
        },
      ],
    },
  ],
});
