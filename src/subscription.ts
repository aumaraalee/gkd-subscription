import { defineGkdSubscription } from '@gkd-kit/define';
import { batchImportApps } from '@gkd-kit/tools';
import categories from './categories';
import globalGroups from './globalGroups';

export default defineGkdSubscription({
  // 订阅 ID：随机大数，避免与现有订阅冲突
  id: 402074110,
  name: 'aumaraalee 的订阅',
  version: 1,
  author: 'aumaraalee',
  checkUpdateUrl: './gkd.version.json5',
  supportUri: 'https://github.com/aumaraalee/gkd-subscription',
  categories,
  globalGroups,
  apps: await batchImportApps(`${import.meta.dirname}/apps`),
});
