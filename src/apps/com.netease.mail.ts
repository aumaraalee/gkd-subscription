import { defineGkdApp } from '@gkd-kit/define';

// 网易邮箱大师：移植官方订阅规则（去掉 quickFind/snapshotUrls 以兼容当前 API）
export default defineGkdApp({
  id: 'com.netease.mail',
  name: '网易邮箱大师',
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
      actionCdKey: 0,
      actionMaximumKey: 0,
      rules: [
        {
          key: 0,
          matches: '[text*="跳过"][text.length<=10]',
          excludeMatches: '[id="com.netease.mail:id/ad_skip"][clickable=false]',
        },
        {
          key: 1,
          matches: '[id$="tt_splash_skip_btn"]',
        },
        {
          key: 2,
          matches:
            'FrameLayout > FrameLayout[childCount>2] > @View[clickable=true] + TextView',
        },
      ],
    },
    {
      key: 1,
      name: '更新提示',
      activityIds: [
        'com.netease.mobimail.module.flutter.CustomFlutterActivity',
      ],
      rules:
        '[id="com.netease.mail:id/tv_ignore_this_version"][text="暂不更新"]',
    },
    {
      key: 2,
      name: '全屏广告-邮件列表广告',
      activityIds: ['com.netease.mail.biz.main.MainITabActivity'],
      rules: [
        {
          key: 0,
          matches: '[id="com.netease.mail:id/ad_vip"]',
        },
        {
          preKeys: 0,
          key: 1,
          matches: '[id="com.netease.mail:id/ll_delete"]',
        },
      ],
    },
    {
      key: 5,
      name: '全屏广告-查看成就',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules:
        'TextView[text="恭喜您获得以下成就"] - TextView[text=""][clickable=true]',
    },
  ],
});
