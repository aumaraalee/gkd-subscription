import { defineGkdGlobalGroups } from '@gkd-kit/define';

// 全局开屏广告规则：移植自 gkd-kit/subscription 官方订阅
// 一条规则覆盖所有 App 的「跳过」按钮，命中率最高、维护成本最低
export default defineGkdGlobalGroups([
  {
    key: 0,
    name: '开屏广告',
    // 优先匹配，避免被其它规则抢先
    order: -100,
    // 前 10 秒内生效，每组 App 最多点 2 次
    matchTime: 10000,
    actionMaximum: 2,
    resetMatch: 'app',
    actionCdKey: 0,
    actionMaximumKey: 0,
    rules: [
      {
        key: 0,
        quickFind: true,
        matches: '[text*="跳过"][text.length<10][visibleToUser=true]',
      },
      {
        key: -1,
        matches:
          '[childCount=0][visibleToUser=true][(text.length<10&&(text*="跳过"||text*="跳過"||text*="skip"||text*="Skip")) || id$="tt_splash_skip_btn" || vid*="skip" || vid*="Skip" || (vid*="count" && vid*="down" && vid!*="download") || desc*="跳过" || desc*="skip"]',
      },
    ],
    // 这些 App 易误触，排除
    apps: [
      { id: 'com.tencent.mm', enable: false },
      { id: 'li.songe.gkd', enable: false },
      { id: 'com.android.systemui', enable: false },
      { id: 'com.android.settings', enable: false },
    ],
  },
]);
