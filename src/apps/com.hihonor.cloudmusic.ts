import { defineGkdApp } from '@gkd-kit/define';

// 荣耀音乐（com.hihonor.cloudmusic）
//
// 背景：
//   荣耀音乐是荣耀终端与网易云音乐联合打造的系统预装应用，本质是网易云音乐的定制版。
//   - 应用内部（首页/评论/搜索）沿用网易云音乐的 Activity 与控件 id，
//     典型如 com.netease.cloudmusic.activity.MainActivity、
//     [vid="tag_ad_banner"]、[vid="dsl_dialog_root"]
//   - 开屏广告的跳过按钮文本形如「跳过 4」「跳过 1」
//
// 关键坑（实测确认，这是"规则匹配到了但没跳过"的根因）：
//   开屏的「跳过 N」节点是 clickable 的，GKD 默认 action='click' 时
//   会优先走 clickNode（发无障碍 ACTION_CLICK 事件），
//   但该广告 SDK **接收事件却不响应**，表现为广告继续倒计时、按钮没被点掉。
//   官方 API 文档对 clickNode 的原话：
//     「在极少数情况下, 即使节点是 clickable 的, 应用显示接收但是不响应节点点击事件,
//      此时需要手动设置 clickCenter」
//   故这里所有开屏规则显式 action: 'clickCenter'（按坐标手势点击，绕开 SDK 吞事件）。
export default defineGkdApp({
  id: 'com.hihonor.cloudmusic',
  name: '荣耀音乐',
  groups: [
    {
      key: 0,
      name: '开屏广告',
      desc: '右上角「跳过 N」按钮，含倒计时',
      // 开屏只在启动后 15 秒内可能出现，避免误触应用内其它「跳过」按钮
      matchTime: 15000,
      // 主动轮询，兜底 WebView / 自绘开屏不触发无障碍事件的情况
      forcedTime: 10000,
      // 从根节点匹配：倒计时数字是事件节点，「跳过」按钮常是它的兄弟节点
      matchRoot: true,
      // 前 5 秒作为优先级规则，避免开屏规则被 App 内规则阻塞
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
          // 主规则：文本「跳过 4」「跳过广告」「跳过」。
          // 必须 clickCenter —— clickNode 会被广告 SDK 吞掉
          key: 0,
          action: 'clickCenter',
          fastQuery: true,
          matches: '[text*="跳过"][text.length<10][visibleToUser=true]',
        },
        {
          // 荣耀/华为广告 SDK 的无文本跳过控件（vid/id 特征）
          key: -1,
          action: 'clickCenter',
          fastQuery: true,
          matches:
            '[vid="tv_operation_skip" || vid="hiad_skip_text" || id$="hiad_skip_text" || id$="tv_operation_skip" || vid*="splash_skip" || vid*="skip_btn"][visibleToUser=true]',
        },
        {
          // 无文本兜底：用 vid / desc 匹配
          key: -2,
          action: 'clickCenter',
          matches:
            '[childCount=0][visibleToUser=true][(text.length<10&&(text*="跳过"||text*="跳過"||text*="skip"||text*="Skip")) || vid*="skip" || vid*="Skip" || desc*="跳过" || desc*="skip"]',
        },
        {
          // 倒计时变体：「跳过 5」「5s 跳过」「跳过广告」等
          key: -3,
          action: 'clickCenter',
          matches:
            '[childCount=0][visibleToUser=true][text.length<12][(text*="跳过"&&(text*="秒"||text*="s"||text*="S"||text*="广告"))||(text*="skip"&&(text*="秒"||text*="s"||text*="S"))]',
        },
      ],
    },
    {
      key: 1,
      name: '全屏广告-弹窗广告',
      desc: '网易云原生广告弹窗，按返回键关闭',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          action: 'back',
          matches: '[vid="dsl_dialog_root" || id$="dsl_dialog_root"]',
        },
      ],
    },
    {
      key: 2,
      name: '分段广告-推荐页卡片广告',
      desc: '点击[直接关闭]',
      fastQuery: true,
      rules: [
        {
          key: 0,
          action: 'clickCenter',
          matches: '[vid="tag_ad_banner"]',
        },
        {
          key: 1,
          action: 'clickCenter',
          preKeys: [0],
          matches: '[text="直接关闭"]',
        },
      ],
    },
  ],
});
