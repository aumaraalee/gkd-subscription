import { defineGkdApp } from '@gkd-kit/define';

// 抖音：移植官方订阅的广告相关规则（去掉 quickFind/snapshotUrls 以兼容当前 API）
export default defineGkdApp({
  id: 'com.ss.android.ugc.aweme',
  name: '抖音',
  groups: [
    {
      key: 0,
      name: '首页左上角广告',
      activityIds: 'com.ss.android.ugc.aweme.main.MainActivity',
      rules:
        'ViewGroup + FrameLayout[id=null] > FrameLayout[childCount=2][id!=null] > ImageView[desc="关闭"][clickable=true][id!=null]',
    },
    {
      key: 1,
      name: '广告弹窗',
      rules:
        '[id="android:id/content"] >2 RelativeLayout[childCount<=5] > @ImageView[clickable=true][id!=null] - TextView[text="广告"][id!=null]',
    },
  ],
});
