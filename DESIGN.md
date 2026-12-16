---
name: ChugChug
description: Dark marketing site for an offline party game app for iOS
colors:
  canvas: "#0D0C10"
  canvas-deep: "#0a090d"
  paper: "#f4f1eb"
  muted: "rgba(244, 241, 235, 0.68)"
  gold: "#f2cf79"
  ambient-warm: "#eeb64d"
  ambient-balance: "#d88bc5"
  cta: "#e9d5a3"
  cta-ink: "#171512"
  cta-hover: "#f3e2b8"
  glass-tint: "rgba(255, 255, 255, 0.1)"
  glass-stroke: "rgba(255, 255, 255, 0.11)"
  line: "rgba(255, 255, 255, 0.1)"
typography:
  display:
    fontFamily: "ChugChug Rounded, ui-rounded, system-ui, sans-serif"
    fontSize: "clamp(64px, 11vw, 148px)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(40px, 5.4vw, 68px)"
    fontWeight: 650
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(22px, 2.4vw, 28px)"
    fontWeight: 620
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  body-ja:
    fontFamily: "-apple-system, BlinkMacSystemFont, Hiragino Sans, Hiragino Kaku Gothic ProN, Yu Gothic UI, Yu Gothic, Meiryo, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  body-sm:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  body-xs:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.4
  meta:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.3
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.16em"
  brand-nav:
    fontFamily: "ChugChug Rounded, ui-rounded, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 800
    letterSpacing: "-0.04em"
  store:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.1
  hero-subtitle:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(18px, 2vw, 26px)"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "-0.02em"
  games-emphasis:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(42px, 6vw, 76px)"
    fontWeight: 650
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  game-card-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(18px, 1.8vw, 24px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  game-card-featured-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(26px, 2.8vw, 36px)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  download-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(34px, 4.6vw, 56px)"
    fontWeight: 650
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  privacy-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(48px, 6vw, 76px)"
    fontWeight: 650
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  privacy-section:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(22px, 2.4vw, 30px)"
    fontWeight: 620
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  display-mobile:
    fontFamily: "ChugChug Rounded, ui-rounded, system-ui, sans-serif"
    fontSize: "clamp(44px, 14vw, 62px)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  display-mobile-wide:
    fontFamily: "ChugChug Rounded, ui-rounded, system-ui, sans-serif"
    fontSize: "clamp(56px, 18vw, 88px)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.04em"
rounded:
  card: "clamp(30px, 3vw, 40px)"
  card-large: "clamp(40px, 4.4vw, 54px)"
  card-corner-shape: "squircle"
  control: "999px"
  download: "{rounded.card-large}"
  phone: "clamp(32px, 4vw, 44px)"
  phone-min: "32px"
spacing:
  section: "clamp(96px, 12vw, 160px)"
  touch-min: "44px"
  cta-height: "60px"
components:
  button-store:
    backgroundColor: "{colors.cta}"
    textColor: "{colors.cta-ink}"
    rounded: "{rounded.control}"
    height: "{spacing.cta-height}"
    padding: "12px 22px"
  button-store-hover:
    backgroundColor: "#f3e2b8"
    textColor: "{colors.cta-ink}"
  nav-pill:
    backgroundColor: "rgba(255, 255, 255, 0.07)"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    height: "{spacing.touch-min}"
  game-card:
    backgroundColor: "#161618"
    textColor: "{colors.paper}"
    rounded: "{rounded.card}"
---

# Design System: ChugChug

## Overview

**Creative North Star: "After-Hours Glass Bar"**

深色夜晚画布（#0D0C10）对齐 App 原生微醺视觉：画面以品牌字和真实截图为主体，背景辅以双色环境漫反射光晕（右上暖金 #F1B74E 与左下微醺玫瑰粉紫 #D88BC5）。导航保留一层磨砂，其余表面为深色实色。气质完全对齐 iOS 原生质感与微醺派对氛围，而非冰冷的仪表盘或卡片堆砌的 SaaS 模板。

拒绝：浅色奶油衬线海报风、杂乱无序的刺眼多色霓虹、首屏塞满统计与徽章。

**Key Characteristics:**
- 深色 canvas（#0D0C10）+ 暖金品牌与下载按钮
- 对齐 App 原生的双色环境漫反射（暖金与微醺粉紫）
- 磨砂只用于导航
- 品牌展示字（ChugChug Rounded）压过正文
- 真实手机截图作为主视觉证据

## Colors

夜晚派对色板：近黑底、奶油纸色字、暖金用于品牌字、焦点环和 App Store 按钮。背景采用对齐原 App 的双色漫反射平衡。

### Primary
- **Warm Gold** (`#f2cf79`): 品牌标记、焦点环
- **CTA Champagne** (`#e9d5a3`): App Store 按钮底色，文字用深墨 `#171512`

### Neutral
- **Canvas** (`#0D0C10` / `#0a090d`): 页面底色，对齐 App 原生深色夜间画布
- **Paper** (`#f4f1eb`): 主文字
- **Muted** (`rgba(244,241,235,0.68)`): 次级说明，保持 ≥4.5:1

### Ambient Lights (对齐 App 原生微醺氛围)
- **Primary Ambient** (`rgba(241, 183, 78, 0.5)` / `#F1B74E`): 右上角温暖金光漫反射
- **Secondary Ambient** (`rgba(216, 139, 197, 0.44)` / `#D88BC5`): 左下角微醺粉紫漫反射，形成静止、柔和的冷暖光晕平衡。禁止将高饱和杂色直接涂抹在内容卡片上。
- 两束光都是圆形渐变，圆心落在角上：核心柔和，外圈拖得长，到圆边正好衰减到 0，不留边线，也不用模糊滤镜。尺寸按 `vmax` 算，竖屏手机和横屏电脑上占的比例一致。

## Typography

展示层用 ChugChug Rounded；界面层用系统 SF/Helvetica 栈以贴近 iOS。除固定 body 阶梯外，营销区块允许流体 `clamp()` 字号（已写入 frontmatter）。

- **Display**：hero 品牌名，`clamp(64px, 11vw, 148px)`；窄屏另有 `display-mobile` / `display-mobile-wide`
- **Headline / Title**：分区标题；游戏区强调用 `games-emphasis`
- **Hero subtitle**：`hero-subtitle`，副文案单层说明
- **Game card title**：普通卡 `game-card-title`；精选卡 `game-card-featured-title`
- **Download / Privacy**：`download-title`、`privacy-title`、`privacy-section`
- **Body / Label**：17px body、11px label kicker
- **日语页**：`/ja/` 整页换用 `body-ja` 栈（Hiragino Sans 优先，Windows 回退 Yu Gothic / Meiryo），保证日文字形；标题与导语用 `word-break: auto-phrase` 按词组断行

## Layout

- 首屏是错位字标：品牌名上下两行，一行暖金，下面一条短金线、一句副文案、下载按钮。酒色只在字内升起一次，结束后静止
- 第二屏是全宽截图跑马灯，用来证明产品。滚动在 body 上吸附：松手落在下一屏起点，屏与屏按内容相接，不再各留一整屏空白
- 第三屏左文右列：一句主张对四条说明。第四屏游戏区标题与首屏同一套字标，金色只落在 All-in-One
- 内容最大宽约 920–1120px，左右内边距随断点收紧
- 游戏区：桌面 3 列，平板 2 列，卡片点一下翻面看规则；手机单列，每张收起时只有名字、时长和一行标语，点一下在原地向下展开规则
- 断点：`900px`、`680px`

卡片采用 Apple 式 continuous rounded rectangle：用 `corner-shape: squircle` 将角部渲染为连续曲率超椭圆。普通卡使用 30–40px 的流体角部范围，精选与下载卡使用 40–54px；移动端沿用同一尺寸体系，不再缩回较小的独立圆角。卡片容器与其共边内容面共享同一 radius/shape token，保持轮廓同心；不支持 `corner-shape` 的旧浏览器回退到相同半径的普通圆角。

## Elevation & Depth

- 结构深度来自实色平面和少量投影。毛玻璃只用于固定导航。
- 功能说明用文字行，不用图标卡片。游戏卡是实色平面，不再按游戏分色。
- 环境光采用对齐 App 原生视觉的双色静止漫反射（暖金与微醺粉紫），不闪烁。首屏酒色只在字内升起一次，不循环。

## Shapes

- 卡片：`22px`
- 控件/导航：全圆角 pill
- 手机框：`clamp(32px, 4vw, 44px)` 大圆角 + 深色边框，像实体设备

## Components

- **Store button**：香槟底、Apple 标记、双行文案，高度 60px
- **Glass nav**：固定居中胶囊，品牌金字 + 下载 pill
- **Game card**：可翻转按钮，图标与时长用纸色，不按 `data-game-key` 分色；需有 `:focus-visible` 金环
- **Screenshot marquee**：可拖拽、按钮与方向键；循环宽度取主 `.screens-group` 的 `offsetWidth`（勿对克隆组使用 `content-visibility`，以免 `scrollWidth`/高度跳变）。菜单截图略大，两侧以遮罩收进画面。下载区不再套玻璃卡片。
- **Rules index**（`/games/`）：每款游戏一行文字，左列游戏名（`title` 字号）加金色箭头，右列一句话玩法和金色标签的人数、时长；整行可点，行与行之间用细线分隔，窄屏改为上下排列。页脚与规则页面包屑都链到这里
- **Language switcher**：页脚地球图标按钮（≥44px 触控目标）展开向上弹出的玻璃菜单，列出 English / 简体中文 / 繁體中文 / 日本語，当前语言带勾选；面板用卡片圆角，选项为 pill，Esc 与点击外部关闭

## Do's and Don'ts

**Do**
- 让品牌名成为首屏最强信号
- 用真实截图证明产品，而不是抽象插画
- 保持次级文字对比度 ≥4.5:1
- 尊重 `prefers-reduced-motion`

**Don't**
- 在首屏堆统计、徽章、日程或促销贴纸
- 用低透明度灰字「假装」次级层级
- 引入杂乱刺眼的多色高饱和霓虹或浅色衬线海报皮肤
- 让游戏强调色散落在 JS 内联样式（应走 CSS `data-game-key`）
