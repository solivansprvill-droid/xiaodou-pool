/**
 * 每日生成 README.md
 * - 邀请码可领数:读主站公开接口 /api/stats?product= (无需密钥)。
 * - Apple ID 只做「打码展示 + 引导回主站」,不公开完整账号密码(避免被爬虫滥用、加速封号)。
 *   打码账号直接写在本文件里(已打码,进公开仓库无风险);完整账号密码只在主站页面上。
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://xiaodou-pool.malehaamshf.workers.dev';
const START_DATE = '2026-11-25'; // 主站上线日

// 邀请码池:slug、名称、领码直达链接
const POOLS = [
  { slug: 'xiaodou', name: '小豆', note: '豆包 AI 个人助理，等候名单兑换' },
  { slug: 'muse', name: 'Muse', note: 'Muse 邀请码，双方各得 10 亿 Token' },
  { slug: 'cue', name: 'Cue', note: 'Manus 旗下个人 Agent 应用，抢先体验' },
  { slug: 'claude', name: 'Claude', note: '访客通行证，7 天 Claude Pro 试用' },
];

// Apple ID 共享池(已打码:账号保留前 3 位 + 邮箱后缀,密码全部隐藏)
const APPLE_IDS = [
  { region: '香港 🇭🇰', account: 'zur••••••••@hotmail.com', status: '可用' },
  { region: '美区 🇺🇸', account: 'lay••••••••@outlook.com', status: '可用' },
  { region: '美区 🇺🇸', account: 'cao••••••••@hotmail.com', status: '可用' },
  { region: '美区 🇺🇸', account: 'Msi••••••••@icloud.com', status: '可用' },
  { region: '美区 🇺🇸', account: 'wan••••••••@163.com', status: '可用' },
  { region: '美区 🇺🇸', account: 'yj6••••••••@163.com', status: '可用' },
  { region: '美区 🇺🇸', account: 'sek••••••••@163.com', status: '可用' },
  { region: '美区 🇺🇸', account: 'jdy••••••••@163.com', status: '可用' },
  { region: '美区 🇺🇸', account: 'lxh••••••••@163.com', status: '可用' },
  { region: '美区 🇺🇸', account: 'niv••••••••@163.com', status: '可用' },
];
const MASK_PW = '••••••••';

async function liveOf(slug) {
  try {
    const res = await fetch(`${SITE}/api/stats?product=${slug}`, {
      headers: { 'user-agent': 'xiaodou-pool-readme' },
      signal: AbortSignal.timeout(20000),
    });
    if (res.ok) return (await res.json()).live ?? 0;
  } catch (e) {
    console.warn(`stats 读取失败 ${slug}:`, e.message);
  }
  return null;
}

const counts = {};
for (const p of POOLS) counts[p.slug] = await liveOf(p.slug);
const totalLive = POOLS.reduce((s, p) => s + (counts[p.slug] ?? 0), 0);

const now = new Date();
const days = Math.max(1, Math.floor((now - new Date(START_DATE)) / 86400000));
const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
const enc = (s) => encodeURIComponent(s);
const linkOf = (slug) => (slug === 'xiaodou' ? `${SITE}/#claim` : `${SITE}/#${slug}`);

const poolRows = POOLS.map((p) => {
  const n = counts[p.slug];
  return `| ${p.name} | ${n === null ? '——' : `**${n}**`} | ${p.note} | [领一个](${linkOf(p.slug)}) |`;
}).join('\n');

const appleRows = APPLE_IDS.map(
  (a) => `| ${a.region} | \`${a.account}\` | \`${MASK_PW}\` | ${a.status} |`
).join('\n');

const readme = `# 邀请码聚合网站 · 小豆 / Muse / Cue / Claude 邀请码免费领 + 每日共享 Apple ID

![更新日期](https://img.shields.io/badge/更新-${dateStr}-fbbf24) ![可领邀请码](https://img.shields.io/badge/今日可领邀请码-${enc(`${totalLive} 个`)}-f59e0b) ![共享 Apple ID](https://img.shields.io/badge/共享 Apple ID-${APPLE_IDS.length}%20个-00e676) ![稳定运行](https://img.shields.io/badge/${enc('已稳定运行')}-${days}%20${enc('天')}-fbbf24) [![主站](https://img.shields.io/badge/${enc('在线领码')}-xiaodou--pool.workers.dev-ff5a1f)](${SITE})

> 🎟️ **${dateStr} 更新 · 今日可领邀请码 ${totalLive} 个 · 共享 Apple ID ${APPLE_IDS.length} 个 · 已稳定运行 ${days} 天**
> 社区自动抓取 + 网友分享，免费领一个码，用完再传给下一位。非官方社区工具，与字节跳动无关。
> 👉 **[在线领码 / 复制 Apple ID](${SITE})** —— 打开页面即可领码、复制账号密码。

---

## ⚠️ 使用前必读(重要)

- 邀请码**未实测、一码一号，切勿付费购买**，闲鱼有被骗报告；领到码请尽快兑换
- Apple ID 是**多人公用**，随时可能被改密或锁定，**仅用于 App Store 下载 App，别做其它用途**
- **防锁机**：只在「App Store」里登录下载，**切勿在「设置 → 顶部 Apple ID」整机登录**(整机登录才可能被远程锁定/抹除)
- **用完退出**：下载完立即在 App Store 退回自己的 ID；已装好的 App 照常使用，不受影响

## 🎟️ 邀请码池

| 产品 | 可领 | 说明 | 领码 |
| ---- | ---- | ---- | ---- |
${poolRows}

领到码之后点「✓ 能用」或「↻ 用不了」反馈一次，失效的码会自动下架；你自己的码也可以在主站分享出来，留给下一位。

## 🍎 Apple ID 共享 · 小火箭

用于在 App Store **免费下载小火箭 Shadowrocket** 等被下架应用。完整账号密码在主站获取(本仓库仅作防丢备用入口，不公开明文账号，避免被爬虫滥用、加速封号)：

👉 **[${SITE}/#appleid](${SITE}/#appleid)** —— 打开页面即可复制当日可用账号密码。

| 地区 | 账号 | 密码 | 状态 |
| ---- | ---- | ---- | ---- |
${appleRows}

## 🚀 三步使用

**领邀请码**：打开[主站](${SITE}) → 选产品分类 → 点「一键领码」→ 复制码去对应 App 里兑换。

**用 Apple ID 下小火箭**：打开「App Store」→ 点右上角头像 → 退出当前 ID → 填入共享账号密码登录(⚠️ 只在 App Store 登录，不要在「设置」里登) → 搜索下载小火箭 Shadowrocket → 下载完立即退回自己的 Apple ID。

## 🔗 更多内容

- 🏠 [邀请码聚合网站(主站)](${SITE}) —— 在线领码、Apple ID 共享
- 💬 站长 X：[@alvinhoLPK](https://x.com/alvinhoLPK)
- 🛍️ 站长小店：[人工智能小铺](https://wzyp.cn/shop/86CA7TA7) · [人工智能小铺2](https://www.16688.com.cn/shop/X8888)

## 📌 声明

- 邀请码与共享账号来自公开网络聚合，本仓库仅做聚合展示与备用入口，**不对可用性与安全性负责**
- 请勿用于任何支付、iCloud 整机登录或其它用途；内容仅供学习交流，请遵守当地法律法规
- 本仓库含推广链接，可能带来收益，不影响内容

⭐ 觉得有用请点个 Star，每天 0:00 自动更新，你会在动态里看到。
`;

writeFileSync(join(ROOT, 'README.md'), readme);
console.log(`README 已生成:${dateStr} · 可领 ${totalLive} 个码 · Apple ID ${APPLE_IDS.length} 个 · ${days} 天`);
