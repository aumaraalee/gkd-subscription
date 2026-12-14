import { defineGkdApp } from '@gkd-kit/define';

// 移植自 gkd-kit/subscription 官方订阅：米家
export default defineGkdApp({
  id: 'com.xiaomi.smarthome',
  name: '米家',
  groups: [
    {
      key: 0,
      name: '米家智惠广告',
      activityIds: 'com.xiaomi.smarthome.SmartHomeMainActivity',
      rules: [
        {
          key: 0,
          matches:
            'RelativeLayout[childCount=2] > ImageView[id!=null] + ImageView[clickable=true][id!=null]',
        },
      ],
    },
  ],
});
