import { defineGkdSubscription } from '@gkd-kit/define';
import { batchImportApps } from '@gkd-kit/tools';
import categories from './categories';
import globalGroups from './globalGroups';

export default defineGkdSubscription({
  // 订阅 ID：随机大数，避免与现有订阅冲突（CI 自动递增版本）
  id: 402074110,
  name: 'aumaraalee 的订阅',
  version: 1,
  author: 'aumaraalee',
  // 版本检测地址：用绝对地址锁定到 5 分钟缓存的 ghproxy 源
  // 避免 jsdelivr 的 12 小时 S3 缓存导致下拉刷新提示「暂无更新」
  checkUpdateUrl:
    'https://ghproxy.net/https://raw.githubusercontent.com/aumaraalee/gkd-subscription/main/dist/gkd.version.json5',
  supportUri: 'https://github.com/aumaraalee/gkd-subscription',
  categories,
  globalGroups,
  apps: await batchImportApps(`${import.meta.dirname}/apps`),
});
