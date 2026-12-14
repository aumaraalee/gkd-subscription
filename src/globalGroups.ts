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
    // 匹配窗口放宽到 15 秒：
    //   冷启动 + 广告延迟下发时，10 秒窗口可能在广告出现前就已到期
    matchTime: 15000,
    // 主动轮询屏幕节点 10 秒：
    //   部分开屏是 WebView / 自绘渲染，不触发 onAccessibilityEvent，
    //   只能靠定时主动查询才能发现「跳过」按钮
    forcedTime: 10000,
    // 每次匹配都从根节点开始：
    //   倒计时数字每秒变化，事件节点是那个数字 TextView，
    //   而「跳过」按钮通常是它的兄弟节点 —— 从事件节点向下遍历必然失败。
    //   这是「倒计时到 3 秒才触发」的最主要原因。
    matchRoot: true,
    // 前 5 秒作为优先级规则，避免开屏规则被 App 内其它规则组阻塞
    priorityTime: 5000,
    // 最多点 3 次：首次命中可能落在不可点的倒计时文字上，需要重试
    actionMaximum: 3,
    // 缩短冷却，让第一次点击未生效后能更快重试
    actionCd: 500,
    resetMatch: 'app',
    actionCdKey: 0,
    actionMaximumKey: 0,
    rules: [
      {
        key: 0,
        // 走 Android 的 findAccessibilityNodeInfosByText 快速查找，
        // 配合 matchRoot 避免全树遍历太慢错过倒计时窗口
        fastQuery: true,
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
      // 荣耀音乐：系统预装应用，开屏用荣耀/网易云广告 SDK（会吞 clickNode 事件），
      // 改用带 clickCenter 的专属规则
      { id: 'com.hihonor.cloudmusic', enable: false },
      // 网易云音乐：官方订阅无开屏组，全局规则走 clickNode 会被 SDK 吞掉，
      // 改用带 clickCenter 的专属规则
      { id: 'com.netease.cloudmusic', enable: false },
    ],
  },
]);
