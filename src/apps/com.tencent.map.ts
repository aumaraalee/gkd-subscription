import { defineGkdApp } from '@gkd-kit/define';

// 腾讯地图开屏广告
// 官方订阅未收录该 App，用通用开屏匹配规则覆盖。
// 腾讯地图开屏广告的「跳过」按钮位置不固定（右上/右下），用文本+id 双匹配兜底。
export default defineGkdApp({
  id: 'com.tencent.map',
  name: '腾讯地图',
  groups: [
    {
      key: 0,
      name: '开屏广告',
      // 开屏只在启动后 15 秒内可能出现，避免误触应用内其它「跳过」按钮
      matchTime: 15000,
      // 主动轮询，兜底 WebView / 自绘开屏不触发无障碍事件的情况
      forcedTime: 10000,
      // 从根节点匹配：倒计时数字是事件节点，「跳过」按钮常是它的兄弟节点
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
          fastQuery: true,
          matches: '[text*="跳过"][text.length<10][visibleToUser=true]',
        },
        {
          key: -1,
          matches:
            '[childCount=0][visibleToUser=true][(text.length<10&&(text*="跳过"||text*="跳過"||text*="skip"||text*="Skip")) || id*="skip" || vid*="skip" || vid*="Skip" || desc*="跳过" || desc*="skip"]',
        },
        {
          // 倒计时式「跳过 5」「跳过广告」等变体
          key: -2,
          matches:
            '[childCount=0][visibleToUser=true][text.length<12][(text*="跳过"&&(text*="秒"||text*="s"||text*="S"||text*="广告"))||(text*="skip"&&(text*="秒"||text*="s"||text*="S"))]',
        },
      ],
    },
  ],
});
