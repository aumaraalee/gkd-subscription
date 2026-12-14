import { defineGkdApp } from '@gkd-kit/define';

// 高德地图
// 官方订阅对高德没有开屏广告规则（只有更新弹窗、签到卡片等），开屏靠全局规则兜底。
// 这里补一个专属开屏组：
//   1. 高德开屏的「跳过」按钮有时是纯图标无文字，需要 id/vid 匹配兜底
//   2. 广告时长 2~5 秒不等，需要放宽倒计时变体的文本匹配
export default defineGkdApp({
  id: 'com.autonavi.minimap',
  name: '高德地图',
  groups: [
    {
      key: 0,
      name: '开屏广告',
      // 开屏只在启动阶段出现，限定 15 秒窗口避免误触应用内「跳过」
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
    {
      key: 1,
      name: '更新弹窗',
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 1,
          name: '更新弹窗-1',
          matches:
            '@[id="com.autonavi.minimap:id/iv_close"] + * > [text^="立即升级"]',
        },
        {
          key: 2,
          name: '更新弹窗-2',
          matches: '@[text="取消"] + * + [text="去下载"]',
        },
      ],
    },
    {
      key: 12,
      name: '加油页面-优惠券弹窗',
      activityIds: 'com.autonavi.map.activity.NewMapActivity',
      rules: [
        {
          key: 0,
          matches:
            '@ImageView < [desc="关闭"][clickable=true] - ViewGroup > ViewGroup > ViewGroup > View[text="立即领取"]',
        },
      ],
    },
  ],
});
