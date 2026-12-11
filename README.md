# Lacewing 官方网站

> 面向 **LC-IDE 低代码平台** 的桌面端 AI 开发与配置工作台（Lacewing Desktop Workbench）正式产品官网。

## 设计系统与页面特点

- **冷银建筑画廊 × 深松青黑曜石舞台**：以冷建筑石色浅底（`#F5F7F6` / `#FFFFFF`）与深松青黑曜石画幅（`#0A1613`）交替构建高对比度视觉层次，配唯一精密松青与明翠强调色（`#0B6B4F` / `#42D9A2`），全站文字对比度满足 WCAG AA `>= 4.5:1`。
- **双离线字体与严格三级正文字号**：全站仅使用 `Plus Jakarta Sans`（搭配中文系统无衬线）与 `JetBrains Mono`（仅用于代码块与 SHA-256 校验值）两套本地离线字体；Hero 以下严格锁定 `--text-heading`、`--text-body`（16px）与 `--text-sm`（14px）三级正文字号。
- **单层交互工作台展台与智能感应顶栏**：首页从 `y = 0` 全出血贯通无边框顶栏，滚动自动感应深松青画幅与浅色画廊无缝切换表面；9 张真实桌面端 2× 截图全部通过单层窗口画框与连接式分段控件交互切换，零嵌套卡片、零装饰胶囊。
- **实用直达的下载、指南与更新日志**：`/downloads`、`/guide`、`/changelog` 均无营销 Hero Banner，直接进入安装包校验、8 章节中文使用指南与完整版本时间线，全面支持 `prefers-reduced-motion`。

---

## 目录结构

```text
lacewing-site/
├── index.html                  # SPA 入口与语义 SEO 元信息
├── public/
│   ├── favicon.svg             # 绿草蛉品牌角标
│   └── screenshots/            # 9 张真实桌面端 2× 工作台截图
├── scripts/
│   ├── postbuild-routes.mjs    # 构建后生成 /downloads /guide /changelog /404.html 静态入口
│   └── sync-release.mjs        # 从 GitHub Releases 拉取公开版本元数据（支持 --dry-run）
└── src/
    ├── App.tsx                 # 多路由导航、锚点定位与 prefers-reduced-motion 滚动适配
    ├── styles/
    │   ├── tokens.css          # 色彩、双字体与三级正文字号设计令牌
    │   └── global.css          # Tailwind v4、离线字体与排版/分段控件/画框原语
    ├── data/
    │   ├── siteConfig.ts       # 站点配置、GitHub 真实下载源及平台检测（Windows 优先）
    │   ├── features.ts         # 首页截图舞台、核心要点、四步受控流程与常见问题数据
    │   ├── guideData.ts        # 8 章节全中文使用指南
    │   └── releases.ts         # v0.0.10 ~ v0.1.16 历代正式版发行记录与资产校验
    ├── components/
    │   ├── Navbar.tsx          # 固定单行顶栏（智能感应深松青与浅底画幅自动切换）
    │   ├── StackedShowcase.tsx # 单层无嵌套工作台视图分段切换展台
    │   ├── Footer.tsx          # 深黑曜石四栏页脚
    │   ├── PixelLogo.tsx       # 精密几何翅脉绿草蛉矢量徽标
    │   └── PixelIcons.tsx      # 28 枚 1.6px 精密线性 SVG 图标集
    └── pages/
        ├── HomePage.tsx        # 首页（深松青 Hero 舞台 + 四幕实景编排 + 高频问答 + 收束带）
        ├── DownloadsPage.tsx   # /downloads 平台分段下载、SHA-256 校验与放行指引
        ├── GuidePage.tsx       # /guide 粘性目录与 65ch 中文使用指南
        └── ChangelogPage.tsx   # /changelog 版本筛选跳转与发布时间线
```

---

## 本地开发与静态构建

使用 `pnpm`（`Node >= 20` / `pnpm >= 10`）管理依赖，字体通过 `@fontsource/plus-jakarta-sans` 与 `@fontsource/jetbrains-mono` 随构建离线打包，无外部字体 CDN 依赖。

```bash
pnpm install
pnpm dev          # 启动本地开发服务器
pnpm typecheck    # TypeScript 静态类型检查
pnpm build        # 生产构建并自动生成 /downloads、/guide、/changelog、/404.html
pnpm preview      # 本地预览构建产物
```
