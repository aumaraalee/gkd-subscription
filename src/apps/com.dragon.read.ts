import { defineGkdApp } from '@gkd-kit/define';

// 移植自 gkd-kit/subscription 官方订阅：番茄免费小说
export default defineGkdApp({
  id: 'com.dragon.read',
  name: '番茄免费小说',
  groups: [
    {
      key: 0,
      name: '卡片式广告',
      activityIds: [
        'com.dragon.read.ad.banner.ui',
        'com.dragon.read.reader.ReaderActivity',
        'com.dragon.read.reader.ui.ReaderActivity',
      ],
      rules: [
        {
          key: 0,
          matches: '@[clickable=true] TextView[text="关闭此条广告"]',
        },
        {
          key: 1,
          matches: '@ImageView - LinearLayout TextView[text="广告"]',
        },
        {
          key: 2,
          matches:
            'FrameLayout > FrameLayout > ViewGroup[childCount=4] > @FrameLayout[clickable=true][visibleToUser=true] > ImageView',
        },
        {
          key: 3,
          matches:
            '[id="com.dragon.read:id/layout_banner_ad_bg"] > [id="com.dragon.read:id/close_button"]',
        },
      ],
    },
    {
      key: 1,
      name: '更新弹窗',
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [{ key: 0, matches: '@[text="以后再说"] + [text="优先体验"]' }],
    },
    {
      key: 2,
      name: '首页右侧悬浮广告',
      activityIds: [
        'com.dragon.read.pages.main.MainFragmentActivity',
        'com.dragon.read.ad.openingscreenad.OpeningScreenADActivity',
      ],
      rules: [
        {
          key: 0,
          matches:
            '[id="android:id/content"] > FrameLayout[childCount=1] > RelativeLayout[childCount=1] >2 ImageView[id!=null][clickable=true]',
        },
      ],
    },
    {
      key: 3,
      name: '优惠券弹窗',
      rules: [
        {
          key: 0,
          name: '电商惊喜券',
          activityIds: 'com.dragon.read.pages.main.MainFragmentActivity',
          matches:
            '@LynxFlattenUI[id=null][text=""][clickable=true] - [text="去逛商城"] -4 [text$="电商惊喜券"]',
        },
        {
          key: 1,
          name: '爆款好物一分购',
          activityIds: 'com.dragon.read.pages.main.MainFragmentActivity',
          matches:
            '@ImageView[clickable=true] <2 LinearLayout[childCount=2] < [id="android:id/content"][childCount=1]',
        },
      ],
    },
    {
      key: 5,
      name: '分段广告',
      rules: [
        {
          key: 0,
          name: '阅读页面广告弹窗-点击反馈按钮',
          activityIds: 'com.dragon.read.reader.ui.ReaderActivity',
          matches: '[text="反馈"][visibleToUser=true]',
        },
        {
          key: 1,
          name: '阅读页面广告弹窗-点击不感兴趣',
          activityIds: 'com.dragon.read.reader.ui.ReaderActivity',
          matches: '@ViewGroup[clickable=true] > [text="不感兴趣"]',
          preKeys: 0,
        },
        {
          key: 2,
          name: '阅读页面广告弹窗-点击下一页',
          activityIds: 'com.dragon.read.reader.ui.ReaderActivity',
          matches:
            '[id="com.dragon.read:id/readFlowNonRoundEntranceLayout"] [id="com.dragon.read:id/relativeRight"]',
        },
        {
          key: 3,
          name: '阅读页面广告弹窗-点击反馈',
          activityIds: 'com.dragon.read.reader.ui.ReaderActivity',
          matches: '[text="看视频免广告"] - [text="反馈"]',
        },
        {
          key: 4,
          name: '阅读页面广告弹窗-点击不感兴趣 #2',
          activityIds: 'com.dragon.read.reader.ui.ReaderActivity',
          matches: '[text="举报"] <2 ViewGroup - ViewGroup[clickable=true]',
          preKeys: 3,
        },
      ],
    },
    {
      key: 12,
      name: '关闭阅读-全屏广告',
      desc: '点击右上角【关闭】',
      activityIds: 'com.dragon.read.reader.ui.ReaderActivity',
      rules: [
        {
          key: 0,
          matches:
            'TextView[text="广告"] +2 Button[id="com.dragon.read:id/close"]',
        },
      ],
    },
  ],
});
