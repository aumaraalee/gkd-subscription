import { defineGkdApp } from '@gkd-kit/define';

// 网易云音乐（com.netease.cloudmusic）
//
// 说明：
//   官方订阅收录了网易云音乐，但**没有「开屏广告」组**（开屏交给全局规则）。
//   而全局规则用的是默认 action，对网易云的开屏广告会走 clickNode，
//   该广告 SDK 接收无障碍事件但不响应 → 表现为「跳过按钮匹配到了却没被点掉」。
//   官方 API 文档明确：这种情况需要手动指定 clickCenter。
//   因此这里补一个专属开屏组，用 clickCenter 手势点击。
export default defineGkdApp({
  id: 'com.netease.cloudmusic',
  name: '网易云音乐',
  groups: [
    {
      key: 0,
      name: '开屏广告',
      desc: '右上角「跳过 N」按钮，含倒计时',
      matchTime: 15000,
      forcedTime: 10000,
      matchRoot: true,
      priorityTime: 5000,
      actionMaximum: 3,
      actionCd: 500,
      resetMatch: 'app',
      actionCdKey: 0,
      actionMaximumKey: 0,
      rules: [
        {
          key: 0,
          action: 'clickCenter',
          fastQuery: true,
          matches: '[text*="跳过"][text.length<10][visibleToUser=true]',
        },
        {
          // 无文本跳过控件兜底
          key: -1,
          action: 'clickCenter',
          matches:
            '[childCount=0][visibleToUser=true][(text.length<10&&(text*="跳过"||text*="跳過"||text*="skip"||text*="Skip")) || vid*="skip" || vid*="Skip" || desc*="跳过" || desc*="skip"]',
        },
        {
          // 倒计时变体
          key: -2,
          action: 'clickCenter',
          matches:
            '[childCount=0][visibleToUser=true][text.length<12][(text*="跳过"&&(text*="秒"||text*="s"||text*="S"||text*="广告"))||(text*="skip"&&(text*="秒"||text*="s"||text*="S"))]',
        },
      ],
    },
  ],
});
