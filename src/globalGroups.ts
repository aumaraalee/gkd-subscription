import { defineGkdGlobalGroups } from '@gkd-kit/define';

// 全局开屏广告规则
//
// 作用：一条规则覆盖所有 App 的开屏「跳过」按钮，这是覆盖率最高的方案。
// 你在别的 App 里看到开屏被跳过，就是这条规则生效的结果 —— 这是设计意图。
//
// 关于「已有专属开屏规则的 App」：
// 官方订阅的策略是，这些 App 改用各自的专属规则，全局规则对它们自动关闭，
// 避免两条规则重复触发、互相抢点击。这里采用同样策略。
export default defineGkdGlobalGroups([
  {
    key: 0,
    name: '开屏广告',
    // 优先匹配，避免被其它规则抢先
    order: -100,
    // 前 10 秒内生效，每个 App 最多点 2 次
    matchTime: 10000,
    actionMaximum: 2,
    resetMatch: 'app',
    actionCdKey: 0,
    actionMaximumKey: 0,
    rules: [
      {
        key: 0,
        matches: '[text*="跳过"][text.length<10][visibleToUser=true]',
      },
      {
        key: -1,
        matches:
          '[childCount=0][visibleToUser=true][(text.length<10&&(text*="跳过"||text*="跳過"||text*="skip"||text*="Skip")) || id$="tt_splash_skip_btn" || vid*="skip" || vid*="Skip" || (vid*="count" && vid*="down" && vid!*="download") || desc*="跳过" || desc*="skip"]',
      },
      {
        // 补充：仅含文字的倒计时跳过（如「5 秒后跳过」「跳过 5」）
        key: -2,
        matches:
          '[childCount=0][visibleToUser=true][text.length<12][(text*="跳过"&&(text*="秒"||text*="s"||text*="S"))||(text*="skip"&&(text*="秒"||text*="s"||text*="S"))]',
      },
    ],
    // 以下 App 关闭全局规则，改用各自的专属规则（官方同款策略）
    apps: [
      { id: 'com.tencent.mm', enable: false },
      { id: 'li.songe.gkd', enable: false },
      { id: 'com.android.systemui', enable: false },
      { id: 'com.android.settings', enable: false },
      { id: 'com.huawei.health', enable: false },
      { id: 'com.tencent.androidqqmail', enable: false },
      { id: 'com.citiccard.mobilebank', enable: false },
      { id: 'com.netease.mail', enable: false },
      { id: 'com.autonavi.minimap', enable: false },
      { id: 'com.tencent.map', enable: false },
    ],
  },
]);
