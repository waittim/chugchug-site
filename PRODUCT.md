# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

派对场景下的朋友、同学、同事——需要快速开局、少解释、在弱网或离线环境也能玩下去的人。站点访客主要是想确认 App 玩法与下载入口的潜在用户。

## Product Purpose

这是 iOS 聚会游戏 App ChugChug（中文品牌：吨吨吨）的官网。站点用真实产品截图与游戏清单说明「不带道具也能玩到散场」，并引导访客前往 App Store 下载。

成功标准：访客理解产品定位、看到足够玩法证据、完成下载点击。

## Positioning

已发布版本提供 14 款离线聚会游戏，内置规则和道具。部分玩法支持附近联机，App 支持电视投屏。更大的触控区域和更少的操作步骤让开局更轻松。App 无广告，面向 iOS 用户。

## Operating Context

- 首页：`/`（`?lang=en|zh|zh-Hant`）
- 隐私政策：`/privacy.html`（同语言参数）
- 主 CTA：App Store（`id6758532049`）
- 支持邮箱：`support@chugchug.app`
- 部署：GitHub Pages，自定义域名 `chugchug.app`
- 本地开发：`npm run dev`（Vite）

## Capabilities and Constraints

### Capabilities

- 三语内容（简体 / 繁体 / 英文）
- 全量 App 截图跑马灯（可拖拽、键盘与按钮浏览）；`zh` 与 `zh-Hant` 共用 `public/screenshot/zh/`
- 可翻转的游戏规则卡片网格
- 下载区与页脚语言切换
- 隐私政策说明 App 的本地网络用途与开发者数据收集情况

### Constraints

- 内容以线下聚会为主。明确附近联机使用本地网络，游玩无需互联网或账号
- 站点为静态营销站，不承载登录或支付
- 仅宣传 iOS；不得声称 Android 可用
- 饮酒相关文案需遵守当地法定年龄语境（隐私政策已声明）
- 不得编造评分、评价、定价或社会证明；相关素材未定时不得上线占位

### Open Questions

- 计划增加定价 / 评价等社会证明模块，但具体内容与素材未定

## Brand Commitments

- 英文品牌名：ChugChug
- 简体中文品牌名：吨吨吨
- 展示字体：ChugChug Rounded（本地字体）
- 主强调色：暖金 `#F2CF79`，深色画布 `#0D0C10`，对齐 App 的双漫反射环境光（暖金 `#F1B74E` + 微醺粉紫 `#D88BC5`）

## Evidence on Hand

- App Store 链接与截图资源位于 `public/screenshot/{en,zh}/`（繁体与简体共用 `zh/`）
- `src/seo.js` 提供各语言的页面元数据，`index.html` 和 `privacy.html` 保留英文默认值
- 隐私政策文案在 `src/content/privacy.js`
- 社会证明（评分、评价、定价）尚无可用素材；未来工作不得虚构

## Product Principles

1. 证据优先：用真实截图与游戏规则证明产品，而不是空泛卖点。
2. 线下游玩无需账号或互联网，部分玩法支持附近设备联机。
3. 单一转化：访客的成功动作是前往 App Store；页面不为次要转化分心。
4. iOS 独占表述必须诚实：不承诺 Android 或未上架能力。
5. 三语文案对等：语言切换改变文案，不改变产品事实；截图可按语言组共用。

## Accessibility & Inclusion

- 目标：WCAG AA 级可读与键盘可达
- 已落实：skip link、`:focus-visible`、触控 ≥44px、截图区键盘控制、`prefers-reduced-motion` 尊重
