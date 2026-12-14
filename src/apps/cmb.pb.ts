import { defineGkdApp } from '@gkd-kit/define';

// 移植自 gkd-kit/subscription 官方订阅：招商银行
export default defineGkdApp({
  id: 'cmb.pb',
  name: '招商银行',
  groups: [
    {
      key: 10,
      name: '朝朝宝-广告弹窗',
      activityIds:
        'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
      rules: [
        { key: undefined, matches: '[id="cover-img"] + [text="关闭推荐"]' },
      ],
    },
  ],
});
