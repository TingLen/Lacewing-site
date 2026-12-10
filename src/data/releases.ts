import type { ReleaseEntry } from '../types/site';

/**
 * Lacewing 版本发布清单。
 * 约定：仅将已打正式 Release Tag 并完成公开资产校验的版本标记为 status: 'latest' / 'previous'；
 * 未打包发版的主线预研能力如需提前展示，应单独使用 status: 'upcoming'，严禁混入已发布安装包。
 */
export const RELEASES: ReleaseEntry[] = [
  {
    version: '0.1.16',
    tag: 'v0.1.16',
    date: '2026-12-09',
    status: 'latest',
    statusLabel: '最新正式版',
    summary:
      '全面 UI/UX 升级（Design System v3 · Quiet Precision）与划词旁路追问上线：重构极简聚焦新建舞台、低噪多环境标识、全局 5 秒撤销条与全能命令面板，同时支持在主对话中划词发起物理只读的旁路追问与独立附件隔离。',
    highlights: [
      'Design System v3 与极简聚焦新建舞台：建立单源主题引擎与 4 级中性表面阶梯，移除新建页多余引导卡片与重复环境标签，严格对齐 800px 空间连续性并默认保留冬季飘雪特效（外观页可一键切换）',
      '低噪多环境标识：废除彩色圆点与多药丸堆叠，常规环境采用主题单色排版，仅受保护环境以暖琥珀盾标自然提示「写回需确认」',
      '全局 5 秒撤销条与全站无冲突快捷键：普通会话、旁路追问、记忆条目、自定义环境、模型连接、附件与恢复默认外观均升级为可撤销体验（支持 ⌘Z / Ctrl+Z）；升级 ⌘K 命令面板并新增 ⌘/ 快捷键速查弹窗',
      '划词旁路追问（Side Questions）与独立附件隔离：在任意消息上划词或按 ⌘J 发起旁路追问，全程物理只读隔离不污染主会话草稿，支持独立附件目录、旁路优先联合只读检索与双向溯源引用芯片'
    ],
    groups: [
      {
        kind: 'feat',
        label: '全面 UI/UX 升级（Design System v3 · Quiet Precision）',
        items: [
          '重构单源主题引擎与 4 级中性表面阶梯，修复浅色主题表面层次并收束语义色，统一按钮、键帽、状态胶囊、分段控件、折叠区块及空态/报错态/骨架加载原语；默认保留输入舱冬季飘雪与冰霜边框视觉，并支持在「设置 → 外观与主题」一键关闭。',
          '新建会话页升级为极简聚焦舞台（共享 800px 主内容列宽），移除多余引导卡片与输入舱底部重复环境芯片；废除彩色圆点与多药丸堆叠，常规环境采用主题单色微图标排版，仅受保护环境以暖琥珀盾标提示「写回需确认」。',
          '上线全局 5 秒撤销条（悬停暂停、非输入焦点按 ⌘Z / Ctrl+Z 快捷撤销），将普通会话、旁路追问、记忆条目、自定义环境、模型连接、附件与恢复默认外观升级为可撤销体验；升级 ⌘K 全能命令面板并建立全站无冲突快捷键表（含 ⌘/ 快捷键速查弹窗与 Esc 分层退出）。',
          '统一顶栏 48px 与右侧检查器二级栏 38px 节奏，优化 Markdown 代码块吸顶头、改动审阅、文件树、实时预览、旁路面板与设置中心各分区交互。'
        ]
      },
      {
        kind: 'feat',
        label: '划词旁路追问与独立附件隔离',
        items: [
          '支持在主对话消息中划词发起旁路追问（或按 ⌘J 唤起），在检查器侧边栏以锚点徽章与流式增量回答独立深挖细节，全程受物理只读工具白名单与只读持久化 Store 代理隔离，绝不污染主会话草稿与写状态。',
          '每个旁路线程拥有独立附件目录，支持单独上传与预览，并在检索时按「旁路优先 + 主会话兜底」有序联合只读；同步重构引用芯片与附件卡片，支持 side_note / quote 保真抽取、双轨注入与点击双向溯源。',
          '新增分支已加载工具自动恢复：主会话与旁路会话均按分支顺序重放工具变更，自动恢复未休眠的合法延迟工具并严守只读与危险工具隔离红线；同步在 GitHub Release v0.1.16 发布 Windows (x64) 与 macOS (Apple Silicon) 双端安装包及 Ed25519 签名清单（共 10 个资产）。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.16-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.16 · Windows 安装包 (.exe)',
        sizeText: '175.4 MB',
        sha256: '1fd2b03f9e20fdca2c9a68a2d8cf10423a77f6c90a15fff38eab84b54ab75771',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.16/lacewing-agent-0.1.16-win-x64.exe',
        note: '原始大小 183,904,541 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.16-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.16 · macOS 安装包 (.dmg)',
        sizeText: '188.8 MB',
        sha256: '0247645af5a995ce9b9f9c1b575a585ea996e1c9d4a2f7691554f33133509aaf',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.16/lacewing-agent-0.1.16-mac-arm64.dmg',
        note: '原始大小 197,957,467 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.16'
  },
  {
    version: '0.1.15',
    tag: 'v0.1.15',
    date: '2026-12-08',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      '本地 Daemon Bridge、lacewing CLI 与前后端离线知识库全量同步：桌面端新增无头驻留与本地鉴权桥接，外部开发智能体可零大模型 Key 复用已授权环境与 154 项受控工具，同步扩展前端组件目录至 66 项、后端方法库至 570 项。',
    highlights: [
      '单实例双态架构与本地 Daemon Bridge：新增 --daemon-headless 零窗口后台驻留模式与 0600 权限本地 UDS / Named Pipe 鉴权桥接，平台凭据全程隔离在主进程内不出进程',
      '通用 lacewing CLI 与跨生态 SKILL.md：外部 Coding Agent 可直接复用已授权环境调用全部 154 项受控业务工具、无头实时预览抓包与截图落盘，并经主窗口或独立置顶确认窗完成带外人工审批',
      '前后端离线知识库全量对齐：前端组件目录同步更新至 66 个页面组件与画布物料（含 18 个远程业务插件）；后端方法知识库同步升级至 74 个标准 Handler / 570 个标准 @PluginMethod（行为卡片 570/570 全覆盖）'
    ],
    groups: [
      {
        kind: 'feat',
        label: '本地 Daemon Bridge 与 lacewing CLI',
        items: [
          '桌面端新增单实例双态架构（GUI 模式与 --daemon-headless 无头后台模式，空闲 30 分钟且无脏草稿自动休眠），通过 0600 权限保护的本地 Unix Domain Socket / Windows Named Pipe 与 256 位随机密钥暴露鉴权桥接，确保平台凭据不落地、不出主进程。',
          '新增零 Electron 依赖的 @lacewing-agent/cli 与跨生态 SKILL.md：外部开发智能体无需配置 Lacewing 内部大模型 Key，即可复用已授权环境调用全部 154 项受控工具（支持关键词跨命名空间检索、@file 入参与大输出落盘）、执行无头预览抓包与截图落盘，并由带外人工确认窗把关高危写操作。'
        ]
      },
      {
        kind: 'improve',
        label: '前后端知识库全量同步与发布资产',
        items: [
          '前端组件目录（component-catalog.json）同步更新至 66 个页面组件与画布物料，远程业务插件扩展至 18 个（新增领退料拣货/接收、排产任务甘特图、成品入库接收、扫码车间作业并同步检验批创建最新规格）；后端方法知识库同步升级至 lowcode-next dev@99fadc7b（74 个标准 Handler / 570 个标准 @PluginMethod，行为卡片 570/570 全量对齐）。',
          '同步在 GitHub Release v0.1.15 发布 Windows (x64) 与 macOS (Apple Silicon) 双端安装包及 Ed25519 签名清单（共 10 个资产）。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.15-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.15 · Windows 安装包 (.exe)',
        sizeText: '175.3 MB',
        sha256: 'e4f024494d0c95e84636dd07a14dfdff1324dc6ecf47e9a5271ffb30a6da54f8',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.15/lacewing-agent-0.1.15-win-x64.exe',
        note: '原始大小 183,806,325 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.15-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.15 · macOS 安装包 (.dmg)',
        sizeText: '188.7 MB',
        sha256: 'a256d7ee816ba3e55b095398d2fce012fb8a36503cba591a4a3875ec03967b12',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.15/lacewing-agent-0.1.15-mac-arm64.dmg',
        note: '原始大小 197,865,243 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.15'
  },
  {
    version: '0.1.14',
    tag: 'v0.1.14',
    date: '2026-12-04',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      '批量新增实体字段 add_entity_fields 与本轮同类批量同意审批机制上线：支持单次汇总确认批量新增最多 100 个字段，并为增量类写工具引入按作用域隔离且自动回收授权的本轮批量放行体验。',
    highlights: [
      '批量新增实体字段（add_entity_fields）：支持单次为同一实体提交最多 100 个字段，单次预检去重冲突校验、仅弹出一张汇总确认卡，顺序写入遇错即停并清晰汇报进度',
      '通用「本轮同类全部同意」审批机制：覆盖元数据建实体/加字段/约束、定时任务、标签与大屏新建/改名/启停等增量写工具，按目标作用域细粒度隔离并在本轮结束时自动回收授权',
      '高危与受保护边界不降级：删除、回滚、整页/设置提交与应用更新继续保持逐次确认，受保护环境批量同意仍须通过环境名二次确认门禁'
    ],
    groups: [
      {
        kind: 'feat',
        label: '批量加字段与本轮同类批量同意机制',
        items: [
          '在 metadata 命名空间新增 add_entity_fields 批量加字段工具，支持一次为同一实体提交最多 100 个字段：预检阶段单次拉取存量字段并完成批内去重、存量冲突与类型规则校验，仅弹出一张汇总确认卡片；执行阶段按顺序写入，遇错即停并清晰汇报已成功、失败原因与未执行清单，写后自动刷新页面实体字段缓存。',
          '引入通用「本轮同类全部同意」审批机制：针对增量/可重复类写工具支持按目标作用域细粒度批量放行，自动放行条目完整保留时间线「已自动批准」审计记录并写入会话日志，在当前轮次结束、新消息开始、中止或会话关闭时自动回收授权。'
        ]
      },
      {
        kind: 'improve',
        label: '安全边界保障与发布资产',
        items: [
          '删除、回滚、整页/设置提交、应用更新等高危操作继续保持逐次人工确认；受保护环境下批量同意仍受环境名二次确认门禁保护，并将 add_entity_fields 纳入许可写工具门禁与中文标签体系。',
          '同步在 GitHub Release v0.1.14 发布 Windows (x64) 与 macOS (Apple Silicon) 双端安装包及 Ed25519 签名清单（共 10 个资产）。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.14-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.14 · Windows 安装包 (.exe)',
        sizeText: '175.3 MB',
        sha256: '00a8e2fc114cb72338df54a27f8b85cf4b951edb824f10afe33052a77ddcc864',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.14/lacewing-agent-0.1.14-win-x64.exe',
        note: '原始大小 183,807,052 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.14-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.14 · macOS 安装包 (.dmg)',
        sizeText: '188.6 MB',
        sha256: 'f6bf8644a66482cf26d698a0afdc3e5e57d19488d589824f69cc029687f8b8a9',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.14/lacewing-agent-0.1.14-mac-arm64.dmg',
        note: '原始大小 197,798,496 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.14'
  },
  {
    version: '0.1.13',
    tag: 'v0.1.13',
    date: '2026-12-04',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      '数据模型元数据安全增量管理、左导与页面级联删除回滚、应用设置删除与 admin 成员管理及远程前端插件独立删除上线，所有写入与删除均具备备份快照与严格防误删边界。',
    highlights: [
      '数据模型元数据安全增量管理（metadata 命名空间）：支持查询实体/字段详情及经确认后的新建实体、修改描述、新增字段、添加唯一约束与刷新 DDL，严格禁止物理删表、删字段与 test-sql',
      '左导与页面级联删除及快照回滚：新增 delete_navigation_item，禁止直删非空分组，删除页面时自动采集主页面与关联抽屉子页面快照并支持回滚重建与 ID 重映射',
      '字典、参数、角色安全删除与 admin 成员管理：新增 delete_dict / delete_dict_item / delete_param / delete_app_role（附影响提示），放开内置 admin 角色成员增删',
      '远程前端插件独立删除与恢复：新增 delete_web_plugin，删除前自动备份 .tar.gz 至本机并核验引用，支持无本地工程目录下直接从本机备份恢复上线'
    ],
    groups: [
      {
        kind: 'feat',
        label: '元数据增量管理与左导/页面级联删除回滚',
        items: [
          '新增 metadata 命名空间（8 个工具），支持只读查询实体列表、实体与字段详情，以及经管理员鉴权与人工确认后的新建实体、更新描述/备注、新增字段、添加唯一约束和刷新 DDL（写后自动刷新页面实体字段缓存）；物理删表、物理删字段、test-sql、系统审计列与 *_text 翻译列保持严格禁止。',
          '新增 delete_navigation_item 工具：禁止直接删除非空分组；删除 COMMON_PAGE 时自动采集主页面及关联 INNER_PAGE 抽屉子页面快照，提交后级联清理，回滚时按快照重建分组/页面层级并自动重映射子页 ID。'
        ]
      },
      {
        kind: 'feat',
        label: '设置删除、admin 成员管理与插件独立删除',
        items: [
          '新增 delete_dict、delete_dict_item、delete_param 与 delete_app_role（结合存量页面与后端用法索引提示影响），放开 admin 内置角色的成员增删（仍禁止改名、删除与改页面/按钮权限，且继续不接管租户级角色），并完善 resolve_app_settings 按快照重建已删配置与清理当次新建项。',
          '新增 delete_web_plugin 工具，删除前自动下载 .tar.gz 到本机备份并核验存量页面引用、先停用再删除，支持后续通过 restore_plugin 直接从本机备份恢复上线；同步在 GitHub Release v0.1.13 发布双端安装包及 Ed25519 签名清单（共 10 个资产）。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.13-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.13 · Windows 安装包 (.exe)',
        sizeText: '175.3 MB',
        sha256: 'cdc305d026a489f4c71fff04ad7a6215b2f678e8e4f2f552569ad2a8e4714e52',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.13/lacewing-agent-0.1.13-win-x64.exe',
        note: '原始大小 183,793,530 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.13-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.13 · macOS 安装包 (.dmg)',
        sizeText: '188.6 MB',
        sha256: '06bf9702351a0128ea3dffd833b6951e0cabf69d28694683899356ecf4861b37',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.13/lacewing-agent-0.1.13-mac-arm64.dmg',
        note: '原始大小 197,798,250 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.13'
  },
  {
    version: '0.1.12',
    tag: 'v0.1.12',
    date: '2026-12-04',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      '应用更新服务插件 OSS 备份删旧重建闭环与独立 delete_plugin 工具上线：确保应用市场新版服务插件可靠覆盖写入，并在全场景异常下支持从本机校验备份自动回滚重建。',
    highlights: [
      '应用更新服务插件安全闭环：update_app 前自动下载已启用服务插件旧 .jar 到本机并校验魔数与 SHA-256，依次停用删除旧版后再执行更新并核验版本与 ossId 变化',
      '全场景自动回滚重建与断点恢复：停用/删除失败、无新版本或新版未含原插件时自动上传本机 .jar 备份并重建启用，支持 401/断网后的 resolve_app_update 受限恢复',
      '多版本插件优先匹配与独立 delete_plugin 工具：同 pluginId 多版本共存时优先启用最新版本，并新增先备份校验再停用删除的独立插件删除工具'
    ],
    groups: [
      {
        kind: 'feat',
        label: '服务插件备份重建闭环与 delete_plugin 工具',
        items: [
          '升级 update_app 流程：更新前自动获取已启用服务插件签名链接，下载旧 .jar 到本机并校验 ZIP/JAR 魔数与 SHA-256；校验通过后依次停用界面插件、停用并删除服务插件（含同 pluginId 历史停用行），确保应用市场新版服务插件准确覆盖写入并汇报版本与 ossId 变化。',
          '新增受管理员权限与人工确认卡片保护的独立 delete_plugin 工具，支持对指定服务插件（service）或界面插件（web）先下载备份校验，再执行停用与删除。'
        ]
      },
      {
        kind: 'fix',
        label: '全场景回滚保护、多版本修复与发布资产',
        items: [
          '补齐全场景自动回滚重建与断点恢复：若停用/删除失败、平台提示已是最新版本、更新失败或新版商店未包含原服务插件，自动从本机 .jar 备份重新上传、新增并启用，同时支持 401/断网暂停后的 resolve_app_update 恢复；修复同 pluginId 多版本共存时未优先启用最新版本的问题。',
          '同步在 GitHub Release v0.1.12 发布 Windows (x64) 与 macOS (Apple Silicon) 双端安装包及 Ed25519 签名清单（共 10 个资产）。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.12-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.12 · Windows 安装包 (.exe)',
        sizeText: '175.2 MB',
        sha256: '7b1858628b9f9361a2e991bd9d1542ca180fcf8fe60f217fe4a56a4eff7e6204',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.12/lacewing-agent-0.1.12-win-x64.exe',
        note: '原始大小 183,751,028 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.12-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.12 · macOS 安装包 (.dmg)',
        sizeText: '188.6 MB',
        sha256: '1c83e9b35b05f7942d23db6f0a6862eb48104989afb2feaf6a5fc1d9b08bd853',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.12/lacewing-agent-0.1.12-mac-arm64.dmg',
        note: '原始大小 197,778,804 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.12'
  },
  {
    version: '0.1.11',
    tag: 'v0.1.11',
    date: '2026-12-04',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      '冬季限定输入舱飘雪彩蛋与玻璃窗花冰霜特效上线：在输入舱顶缘呈现细腻飘雪与键入弹跳动画、边角凝结可自动退隐的冰蓝窗花霜纹，并在外观设置中提供独立持久化开关。',
    highlights: [
      '输入舱冬季飘雪彩蛋（默认开启）：顶部呈现柔和飘落雪花与起伏积雪轮廓，输入字符时雪点轻盈弹跳并伴随细腻雪粒滑落',
      '玻璃窗花与键入渐隐动效：边角凝结羽状冰蓝霜纹且中央保持干净留白，键入文字时顺脉柔和退隐、停顿后缓缓重新凝结，兼容双主题与系统减少动态效果设置',
      '外观设置独立开关：在「设置 → 外观与主题」支持随时一键启停，并在主题导入/导出配置中保持持久化'
    ],
    groups: [
      {
        kind: 'feat',
        label: '输入舱冬季飘雪彩蛋与玻璃窗花特效',
        items: [
          '新增冬季输入舱飘雪特效（默认开启）：输入框顶缘持续飘落雪花并形成柔和起伏积雪轮廓，输入字符时雪点从雪脊轻盈弹跳并伴随微弹与极细雪粒滑落渐隐。',
          '输入舱右上角与左下角内沿凝结冰蓝羽状窗花霜纹，中央阅读与书写区保持清爽留白；键入时冰花柔和退隐、停顿后重新凝结，同时兼容浅色/深色主题与 prefers-reduced-motion 偏好。'
        ]
      },
      {
        kind: 'improve',
        label: '外观设置持久化与发布资产',
        items: [
          '在「设置 → 外观与主题」新增独立冬季飘雪特效开关，支持随时一键关闭或开启，并在主题导出/导入 JSON 配置中持久化保存。',
          '同步在 GitHub Release v0.1.11 发布 Windows (x64) 与 macOS (Apple Silicon) 双端安装包及 Ed25519 签名清单（共 10 个资产）。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.11-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.11 · Windows 安装包 (.exe)',
        sizeText: '175.2 MB',
        sha256: '91f20111c01ff9a23cf2d4d01c199ed0e060f2c1644dfad9f3e0da73d6aee4a8',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.11/lacewing-agent-0.1.11-win-x64.exe',
        note: '原始大小 183,742,463 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.11-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.11 · macOS 安装包 (.dmg)',
        sizeText: '188.6 MB',
        sha256: '0c3a9ef0a56ed4045989c15a8cdfed921ec576a0d068d4284eb231eca59365ba',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.11/lacewing-agent-0.1.11-mac-arm64.dmg',
        note: '原始大小 197,762,173 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.11'
  },
  {
    version: '0.1.10',
    tag: 'v0.1.10',
    date: '2026-12-03',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      '修复选项型系统参数选中校验提示与工具约束说明：拆分未勾选与单选超限两条精确报错，避免多选参数误触发单选提示并减少无效试错。',
    highlights: [
      '精确拆分 choice 选项型系统参数校验提示：区分「至少勾选一项」与「单选模式仅能选一项」，消除多选参数误报',
      '完善 save_param 工具与 options[].selected 字段说明：明确默认选中规则并在未指定默认值时引导先向用户确认'
    ],
    groups: [
      {
        kind: 'fix',
        label: '选项型系统参数校验与工具约束优化',
        items: [
          '将选项型系统参数原本合并的校验报错拆分为两条精确提示：未勾选任何选项时明确提示至少需有一项 selected: true，仅 multiSelect: false 且勾选多项时提示单选限制，避免多选参数误触发单选报错提示并造成多轮试错。',
          '补齐 save_param 工具描述与 options[].selected 参数规则说明，明确至少勾选一项与单选仅一项要求，并在用户未指定默认选中项时引导先确认再配置；同步在 GitHub Release v0.1.10 发布双端安装包及 Ed25519 签名清单（共 10 个资产）。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.10-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.10 · Windows 安装包 (.exe)',
        sizeText: '175.2 MB',
        sha256: '3d096f9da641df9bdd0a6486190b2c2b1b2f570b7701f9befdcc91f3e2b07f2c',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.10/lacewing-agent-0.1.10-win-x64.exe',
        note: '原始大小 183,734,700 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.10-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.10 · macOS 安装包 (.dmg)',
        sizeText: '188.6 MB',
        sha256: '283d474ae83a3cd2e2db46c1c6cd256879463275ef7a41fb15fbc421f86ab84a',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.10/lacewing-agent-0.1.10-mac-arm64.dmg',
        note: '原始大小 197,766,602 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.10'
  },
  {
    version: '0.1.9',
    tag: 'v0.1.9',
    date: '2026-12-03',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      '预览窗口受控只读交互闭环、长会话上下文重锚与工具按域休眠上线：支持在停靠预览中自动点开抽屉/弹窗、切换 Tab 与输入查询验证，压缩后实时重锚未提交草稿，并全面修复 E2E 测试套件与同步文档官网口径。',
    highlights: [
      '预览受控只读交互（`interact_preview`）：支持自动打开抽屉/弹窗子页面、切换 Tab、填写搜索条件并触发查询/重置及关闭浮层，内置 DOM 危险/提交按钮预拦截、后端非只读拦截与导航拦截三层防写护栏',
      '长会话压缩重锚与脏页重复折叠：上下文压缩（Compaction）后实时重锚未提交脏页、左导、设置与画布草稿状态，同一脏页重复读取时自动折叠旧副本防止上下文膨胀',
      '工具按域空闲休眠与伴随唤醒：`tool_search` 召回延迟写工具时自动伴随激活同域校验/提交工具，长会话空闲冷域按轮次及压缩事件自动休眠并保护有未提交草稿的活跃域',
      'E2E 全量恢复与双仓口径对齐：16 套 E2E（159 项）全量适配归一化 Timeline 并 100% 通过，同步更新 139 项工具目录与 9 类在线 JS 说明'
    ],
    groups: [
      {
        kind: 'feat',
        label: '预览受控只读交互闭环（interact_preview）',
        items: [
          '打通主进程 CDP 只读 DOM 交互器与 `interact_preview` 工具，支持点击打开抽屉/弹窗、切换 Tab、向 React 受控输入框写入查询条件并回车查询、以及关闭浮层；交互后自动等待接口静默并输出跨主页面与关联子页面的 Auto-Reconcile 请求对齐及 DOM 几何检查报告。',
          '建立三层防写护栏：DOM 侧预拦截危险/删除/保存/提交/弹窗确认按钮与文件上传下载控件，网络侧拦截非只读业务请求，导航侧阻断跳转登录页与外链，确保预览验证零真实写库风险。'
        ]
      },
      {
        kind: 'improve',
        label: '长会话上下文治理、E2E 修复与官网同步',
        items: [
          '新增 `workspace-anchor` 在上下文压缩后按预算重锚未提交草稿与预览自检状态；新增 `tool-hibernation` 对延迟工具域实施空闲休眠与同域生命周期工具伴随唤醒；同一脏页多次读取时自动折叠已被取代的旧 Schema 结果。',
          '修复 E2E 套件对 Timeline 架构的适配（16 文件 159 用例全通过）并补齐 `typecheck:e2e` / `test:e2e` / `test:evals` 脚本；同步在 GitHub Release v0.1.9 发布 Windows (x64) 与 macOS (Apple Silicon) 双端安装包及 Ed25519 签名清单（共 10 个资产）。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.9-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.9 · Windows 安装包 (.exe)',
        sizeText: '175.2 MB',
        sha256: 'aa6cf1e03225523b2089b6a8928538457ab4005c1613311df6a52ece59fe7664',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.9/lacewing-agent-0.1.9-win-x64.exe',
        note: '原始大小 183,734,601 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.9-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.9 · macOS 安装包 (.dmg)',
        sizeText: '188.6 MB',
        sha256: '796ca249eef0204492bd00ea47f367fc6dd4a42bcee76e41290327a5140c612a',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.9/lacewing-agent-0.1.9-mac-arm64.dmg',
        note: '原始大小 197,766,428 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.9'
  },
  {
    version: '0.1.8',
    tag: 'v0.1.8',
    date: '2026-12-01',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      '后端方法知识库 v2 行为卡片与租户隔离扩展能力上线：为全量 565 个标准后端方法补齐零源码泄漏的结构化行为逻辑卡片，建立增量蒸馏与发版同步门禁，并支持按租户上下文热加载本地定制扩展包。',
    highlights: [
      'Schema v2 后端行为卡片：565 个标准 @PluginMethod 全量补齐业务目的、执行步骤、前置校验、查询过滤、数据副作用、参数/返回说明与配置依赖，让 Agent 真正理解后端业务逻辑',
      '检索与详情按需分层：`search_backend_methods` / `get_backend_method_spec` 支持 `detail` 分级、读写表拆分及全局参数/字典关联检索，兼顾命中精度与上下文体积控制',
      '自动化增量维护与发版门禁：内置 `backend-knowledge:auto` 与 `backend-knowledge:check` 增量更新及落盘一致性校验，并接入发版前硬门禁防止知识漂移',
      '按租户隔离的定制扩展包：公共安装包保持零跨户污染与零源码泄漏，运行时按当前会话租户上下文自动从本机用户目录热合并对应定制方法知识'
    ],
    groups: [
      {
        kind: 'feat',
        label: '后端方法知识库 v2 与按租户隔离扩展包',
        items: [
          '将后端标准 @PluginMethod 知识库升级至 Schema v2，通过独立行为分片为全部 14 类业务域、565 个标准方法生成结构化业务行为卡片，并配合反泄漏校验确保标准安装包零原始 Java/SQL 源码暴露；升级检索与契约查询工具支持摘要/全量双档输出与参数/字典关联检索。',
          '引入按租户隔离的定制知识扩展包（Tenant Overlay）能力与全量扫描构建工具：公共知识库严格排除租户定制包；本机用户目录支持独立生成与一键全量刷新多租户扩展包，运行时按当前会话租户自动热加载并隔离合并。'
        ]
      },
      {
        kind: 'improve',
        label: '知识库增量自动化与发版同步门禁',
        items: [
          '补齐 `backend-knowledge:auto` 与 `backend-knowledge:check` 自动化同步工具链，实现源码变更增量重蒸馏、失效条目清理与产物一致性校验，并接入桌面端构建警告与 `release:prepare` 发版硬门禁。',
          '同步在 GitHub Release v0.1.8 发布 Windows (x64) 与 macOS (Apple Silicon) 双端安装包及 Ed25519 签名清单（共 10 个资产）。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.8-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.8 · Windows 安装包 (.exe)',
        sizeText: '175.2 MB',
        sha256: 'b35bb3b2bc4ebd8d422a4246272a00a4d98cfd8a1b981c422b84d7cc6812a2b9',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.8/lacewing-agent-0.1.8-win-x64.exe',
        note: '原始大小 183,729,430 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.8-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.8 · macOS 安装包 (.dmg)',
        sizeText: '188.6 MB',
        sha256: 'fb4bdc66ca853652d1c7d4d1aa4bba3ae7a1522d5f9b4c6e2480afa54babc9fe',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.8/lacewing-agent-0.1.8-mac-arm64.dmg',
        note: '原始大小 197,756,147 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.8'
  },
  {
    version: '0.1.7',
    tag: 'v0.1.7',
    date: '2026-11-30',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      'Timeline 对话渲染架构全面重构与延迟工具发现机制升级：宿主侧投影归一化 Timeline 并支持按轮分页与增量合批渲染，重构右侧检查器与审批审计交互，同时引入动态 <deferred_tools> 总目录与技能正文自动预激活。',
    highlights: [
      '归一化 Timeline 引擎：宿主侧维护投影与按轮反向分页（默认最近 30 轮），结合按条目细粒度订阅与 rAF 合批消除长对话卡顿与贴底抖动',
      '对话交互与检查器联动升级：用户消息靠右对齐且支持编辑重发与图片附件灯箱，只读工具步默认自动合并，右侧「改动」面板支持 Shiki Diff 视图并补齐审批审计脉冲与 Markdown 一键导出',
      '动态 <deferred_tools> 延迟工具总目录：System Prompt 末尾稳定输出全量延迟工具目录（零硬编码、不破坏多轮 Prompt Cache），引导模型先 search_tools 再调用',
      '技能激活自动预激活依赖工具：read_skill_file 读取技能正文后自动批量激活会话内延迟工具并在后续 <skill_activated> 消息显式告知已就绪工具集'
    ],
    groups: [
      {
        kind: 'feat',
        label: 'Timeline 对话渲染架构与交互体验重构',
        items: [
          '全面重构对话数据与渲染引擎为归一化 Timeline 架构：宿主侧直接投影实时补丁并默认仅加载最近 30 轮历史，支持向上滚动按轮分页回溯；前端实现按条目细粒度订阅、单条错误边界隔离、rAF 增量合批、块级 memo 流式 Markdown（含残缺语法补全与外链安全拦截）及 ResizeObserver 无抖动贴底滚动。',
          '升级对话区与右侧检查器联动体验：用户消息保持靠右对齐并支持历史消息编辑重发与多图附件缩略图灯箱；只读工具步骤默认自动合并；审批操作落盘为只读审计行并支持定位高亮脉冲；右侧「改动」面板新增 Shiki Diff 对比、预览巡检 DOM 布局检查、清空排队消息及一键导出对话为 Markdown。'
        ]
      },
      {
        kind: 'improve',
        label: '动态延迟工具发现与技能预激活机制',
        items: [
          '在 System Prompt 末尾新增按注册表动态生成的 <deferred_tools>（available-tools-directory）总目录与工具发现说明，配合「按工具名排序」的稳定注入确保多轮对话 Prompt Cache 字节稳定，彻底消除模型在未发现延迟工具时盲调导致 `Tool xxx not found` 的报错。',
          '增强技能正文读取流程：当 read_skill_file 成功读取 SKILL.md 后自动扫描可用延迟工具并预激活，随 <skill_activated> 系统消息注入已激活工具列表；同步在 GitHub Release v0.1.7 发布 Windows (x64) 与 macOS (Apple Silicon) 双端安装包及 Ed25519 签名清单（共 10 个资产）。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.7-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.7 · Windows 安装包 (.exe)',
        sizeText: '175.4 MB',
        sha256: 'eb1efb47a49ae49813bb971954c5960b7a84dd6b728503a865a57e8bdde888e5',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.7/lacewing-agent-0.1.7-win-x64.exe',
        note: '原始大小 183,945,101 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.7-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.7 · macOS 安装包 (.dmg)',
        sizeText: '188.4 MB',
        sha256: '6aaa414ff84da8af37ca4354f54d96f6dc08c0dc0b94c5b9865af567c0c72679',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.7/lacewing-agent-0.1.7-mac-arm64.dmg',
        note: '原始大小 197,595,131 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.7'
  },
  {
    version: '0.1.6',
    tag: 'v0.1.6',
    date: '2026-11-27',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      '会话恢复与 Agent Host 启动稳定性修复：修复主进程共享模块被拆分至 chunks 子目录后恢复历史会话报错找不到 agent-host.js 的问题，并修复子进程启动失败时握手永久挂起的问题。',
    highlights: [
      '修复恢复历史会话或首次拉起 Agent Host 时，因构建分块落入 chunks 目录导致的 ERR_MODULE_NOT_FOUND（找不到 agent-host.js）故障',
      '采用兼容 out/main 同级、上级目录及 app.getAppPath() 的多级入口解析策略，确保开发与打包态均准确定位',
      '修复 Agent Host 在发出 ready 前异常退出导致 start() 永久挂起的问题，现在会及时报错、清理状态并支持自动重新拉起',
      '同步加固主窗口 preload 与渲染页入口路径解析，防范后续构建分包引发同类路径失效问题'
    ],
    groups: [
      {
        kind: 'fix',
        label: '会话恢复与 Agent Host 启动修复',
        items: [
          '重构 AgentHostManager 入口定位逻辑（resolveAgentHostEntry），不再假设模块始终位于 out/main 根目录，彻底解决 electron-vite 分包到 out/main/chunks 后恢复会话报找不到 agent-host.js 的问题。',
          '为 Agent Host 启动握手补充异常退出 reject 清理路径，并加固主窗口 preload 与渲染页入口文件解析（resolveOutFile），避免启动阶段卡死或路径偏移。'
        ]
      },
      {
        kind: 'improve',
        label: '双端打包校验与发布资产',
        items: [
          '补充 AgentHostManager 路径解析与启动失败重连单元测试，通过全仓类型检查、135 个测试文件验证及 macOS ad-hoc 深层签名校验。',
          '在 GitHub Release v0.1.6 同步发布 Windows (x64) 与 macOS (Apple Silicon) 双端安装包、增量更新元数据及 Ed25519 签名验证清单（共 10 个资产）。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.6-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.6 · Windows 安装包 (.exe)',
        sizeText: '175.3 MB',
        sha256: 'df5e30ec6f99c7f7ec5bebac5ea0dcc7ef390e0b80a0703aa5ef5d5ae61e0d7e',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.6/lacewing-agent-0.1.6-win-x64.exe',
        note: '原始大小 183,802,211 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.6-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.6 · macOS 安装包 (.dmg)',
        sizeText: '188.5 MB',
        sha256: '2a3cfb7b6ccf3f44624c682001482bb6f627e06b5e838c8af4e5187583834804',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.6/lacewing-agent-0.1.6-mac-arm64.dmg',
        note: '原始大小 197,609,505 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.6'
  },
  {
    version: '0.1.5',
    tag: 'v0.1.5',
    date: '2026-11-27',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      '契约驱动 Schema 语义编辑与预览四合一自检：新增零硬编码的高层语义编辑工具、带抽屉/弹窗子页面的整页递归克隆与栅格智能续排，并将预览自检升级为请求/报错/异常/DOM 几何四合一联动体检及写接口安全拦截。',
    highlights: [
      '从平台源码契约自动抽取槽位规则，新增数据源绑定、字段配置、字典/远程选项、值映射及表格列与动作编排等高层语义工具，减少模型盲猜路径与参数出错',
      '新增整页递归克隆（自动一并克隆关联抽屉/弹窗子页面并重映射动作键）与栅格智能续排/重排工具，自动校验多列紧凑排版与跨行对齐',
      '预览自检（inspect_preview）升级为请求核对、Console 报错、未捕获异常与 DOM 几何布局四合一检查，并对写接口触发预览态安全拦截；提交前自动提示未完成自检的改动',
      '拆解桌面端扩展、预览控制、Agent Host、主进程、状态库与对话区核心模块，并构建覆盖 12 类典型场景的离线/实战评测基准套件'
    ],
    groups: [
      {
        kind: 'feat',
        label: '契约驱动 Schema 编辑与整页克隆',
        items: [
          '基于 LC-IDE 组件与槽位契约沉淀零硬编码语义工具集，补齐表单值映射的第 9 类在线 JS 静态校验，并修复真实编辑场景中空路径静默创建、权限空操作与预览抓包匹配错乱等稳定性问题。',
          '新增整页递归克隆与栅格布局智能续排原语：复制页面时自动携带并重写全部关联抽屉与弹窗子页面，保持源页面零污染；追加或调整字段时优先遵循容器已有列宽节奏并检测尾部失衡。'
        ]
      },
      {
        kind: 'improve',
        label: '预览四合一自检、架构重构与发布资产',
        items: [
          '重构工具扩展、预览拦截与桌面端主渲染骨架为高内聚模块，引入预览写操作安全保护门、提交前未验证提示以及可量化的 12 场景 Eval 评测套件，全面提升复杂表单改造的一次通过率。',
          '在 GitHub Release v0.1.5 同步发布 Windows (x64) 与 macOS (Apple Silicon) 双端安装包、增量更新元数据及 Ed25519 签名验证清单（共 10 个资产）。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.5-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.5 · Windows 安装包 (.exe)',
        sizeText: '175.3 MB',
        sha256: 'ea83d0b94e46661bf2893faf57e9ba8744881ab0834fa96073fc90de952afae2',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.5/lacewing-agent-0.1.5-win-x64.exe',
        note: '原始大小 183,800,365 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.5-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.5 · macOS 安装包 (.dmg)',
        sizeText: '188.5 MB',
        sha256: '2ea4cf9a05c9e83ad2af6895602c9692fd4f6ca34ff67165948d112c7c87b21c',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.5/lacewing-agent-0.1.5-mac-arm64.dmg',
        note: '原始大小 197,609,085 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.5'
  },
  {
    version: '0.1.4',
    tag: 'v0.1.4',
    date: '2026-11-26',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      '对话区思考流、工具轨迹与回复渲染全面重构：将同轮思考推演与工具调用收拢为紧凑降噪的统一执行轨迹，并修复流式代码块高亮闪烁、宽表挤压及回到底部浮钮遮挡问题。',
    highlights: [
      '统一执行轨迹（ExecutionTrace）归并同轮思考与工具调用，带实时秒表并在正文输出约 600ms 后平滑自动收起',
      '思考过程改用左侧引用轨排版，流式思考采用 4.5 行渐隐视窗并自动滚底，支持随时展开全文',
      '工具调用瘦身为 29px 紧凑单行与中文业务语义摘要，点击按需展开「入参 / 返回结果」双视图并支持直达右侧检查器',
      '修复流式代码块 Shiki 高亮反复闪烁清空，新增宽表横向滚动、长代码默认折叠、防遮挡回底浮钮及中断/报错一键恢复按钮'
    ],
    groups: [
      {
        kind: 'feat',
        label: '统一执行轨迹与思维流重构',
        items: [
          '将同轮多段思考推演与连续工具调用合并为统一 ExecutionTrace 轨迹，告别层层嵌套边框卡片与满屏绿色胶囊；历史无错轨迹默认收起，出错步骤仅在局部自动轻展开报错摘要。',
          '思考过程采用左侧竖线引用轨与正文无衬线字体渲染，流式期间启用 4.5 行渐隐预览视窗并自动跟随滚底；工具行以中文语义提取业务目标，提供「合并同类只读步」开关及「查看改动 / 查看文件 / 查看预览」右侧检查器快捷跳转。'
        ]
      },
      {
        kind: 'improve',
        label: '回复区排版打磨与发布资产',
        items: [
          '修复代码块流式生成时 Shiki 高亮反复闪烁的问题，支持超过 24 行的代码块默认折叠与总行数显示，并为宽表格补充横向滚动包装，避免多列表格被挤压变形；将「回到底部」浮钮改为居中锚定于消息舞台底部，彻底解决高输入框遮挡问题，同时补齐本轮产出物摘要条、内联记忆撤销与中断/报错恢复操作按钮。',
          '在 GitHub Release v0.1.4 同步发布 Windows (x64) 与 macOS (Apple Silicon) 双端安装包、增量更新元数据及 Ed25519 签名验证清单（共 10 个资产）。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.4-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.4 · Windows 安装包 (.exe)',
        sizeText: '175.1 MB',
        sha256: '00fb8219a3ea4821869ca573ec8a58f53638eda309b3f2d17c85e7db4ce2acb5',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.4/lacewing-agent-0.1.4-win-x64.exe',
        note: '原始大小 183,606,357 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.4-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.4 · macOS 安装包 (.dmg)',
        sizeText: '188.4 MB',
        sha256: '20e3ac89585c94ffe4cb6d67cb395fead30bc7b0676da3263b3d6090cf14a319',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.4/lacewing-agent-0.1.4-mac-arm64.dmg',
        note: '原始大小 197,507,225 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.4'
  },
  {
    version: '0.1.3',
    tag: 'v0.1.3',
    date: '2026-11-26',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      '同环境多账号按租户隔离会话与登录态自动核验：解决同一环境频繁切换不同账号/租户时左侧会话列表、应用文件夹与快捷搜索混显的问题，并在窗口切回前台时自动核验浏览器端登录态变化。',
    highlights: [
      '同环境多账号按租户（tenant）隔离左侧会话列表、应用文件夹、⌘K 搜索、应用级记忆候选与首页默认选中应用',
      '主窗口切回前台（focus）及设置页「刷新状态」自动静默核验服务端会话，401 失效即自动切回未授权引导',
      '新增跨租户运行时安全保护，阻断向其他租户历史会话发消息、切应用、开预览及跨租户恢复未完成提交',
      '加载当前租户应用列表时自动回填存量历史会话的租户归属，切回原租户可无缝继续原有工作'
    ],
    groups: [
      {
        kind: 'feat',
        label: '多账号租户隔离',
        items: [
          '在浏览器授权与用户信息校验时记录并加密持久化当前租户标识（tenant / tenantName），新建会话与本地索引同步绑定租户归属；未授权状态下隐藏历史会话并引导重新授权。',
          '左侧对话列表、应用文件夹、⌘K 命令面板与跨会话记忆选择器均按当前授权租户过滤，彻底消除跨租户切号时同名应用混淆与上下文错乱；切回原租户自动还原历史会话与上次选中的应用。',
          '为存量无租户标识的老会话提供按应用列表自动回填迁移能力，并拦截对异租户会话发消息、切应用、预览打开及未完成提交继续/回滚等危险写入操作。'
        ]
      },
      {
        kind: 'improve',
        label: '登录态自动核验与发布资产',
        items: [
          '新增窗口聚焦（focus）与设置页「刷新状态」登录态静默核验：在网站端切换租户或退出换号后，切回 Lacewing 自动感知 401 并清除失效凭证，仅保留「在浏览器中授权 / 退出授权」单按钮操作；网络超时或服务端 5xx 异常绝不误清本地登录态。',
          '在 GitHub Release v0.1.3 同步发布 Windows (x64) 与 macOS (Apple Silicon) 双端安装包、增量更新元数据及 Ed25519 签名验证清单（共 10 个资产）。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.3-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.3 · Windows 安装包 (.exe)',
        sizeText: '175.1 MB',
        sha256: '2527af1d52c8026ad455256e019645e84e3cc620c82300f7360ab1c98daf6a58',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.3/lacewing-agent-0.1.3-win-x64.exe',
        note: '原始大小 183,597,886 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.3-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.3 · macOS 安装包 (.dmg)',
        sizeText: '188.3 MB',
        sha256: '0cb8e76fd5032950377ffb658e004fb270dd3c2a3f5206239f1c7e79493a3ac8',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.3/lacewing-agent-0.1.3-mac-arm64.dmg',
        note: '原始大小 197,492,731 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.3'
  },
  {
    version: '0.1.2',
    tag: 'v0.1.2',
    date: '2026-11-25',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      '顶栏窄屏自适应修复：修复右侧检查器（尤其是停靠式实时预览）拉宽时，中间区域顶部工具栏横向溢出并与右边栏重合的样式问题，并为主舞台补充容器查询三级响应式布局。',
    highlights: [
      '修复右侧检查器拉宽压缩主舞台时，顶部工具栏向右溢出并与右边栏重合的样式问题',
      '为主舞台引入 @container 容器查询三级响应规则，窄宽下自动将「点选元素 / 页面自检 / 打开页面」折叠为图标按钮',
      '模型选择器与面包屑随中间区可用宽度自适应缩放与省略，保留空白顶栏拖拽与全部功能按钮可用',
      '同步发布 Windows (x64) 与 macOS (Apple Silicon) 双端安装包及 Ed25519 签名验证清单'
    ],
    groups: [
      {
        kind: 'fix',
        label: '界面布局修复',
        items: [
          '为主舞台容器与顶栏补充横向溢出裁剪与弹性收缩约束，移除多余占位节点，彻底消除右侧实时预览拉宽后顶栏按钮压入右边栏的重合现象。',
          '为「打开页面 / 预览草稿」「点选元素」「页面自检」按钮增加窄宽图标折叠态（保留 Tooltip 悬停提示），在 400px 级窄舞台下仍可完整点击全部工具栏功能。'
        ]
      },
      {
        kind: 'improve',
        label: '响应适配与发布资产',
        items: [
          '模型选择器改用基于主舞台宽度的容器单位（cqi）与三级断点自适应缩放，面包屑在窄宽下优先隐藏环境标签与次要层级以保住当前页面标题。',
          '在 GitHub Release v0.1.2 同步发布 Windows (x64) 与 macOS (Apple Silicon) 双端安装包、增量更新元数据及 Ed25519 签名验证清单（共 10 个资产）。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.2-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.2 · Windows 安装包 (.exe)',
        sizeText: '175.1 MB',
        sha256: '440a21bd154dbc580126cc59bd0cfd05ac69a3c7055f6c9cfc349c5d72335580',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.2/lacewing-agent-0.1.2-win-x64.exe',
        note: '原始大小 183,594,290 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.2-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.2 · macOS 安装包 (.dmg)',
        sizeText: '188.3 MB',
        sha256: 'b87abd483921c2f214a0bf2bba92f21852c13675a3e55aab4a13af5e35bd95a7',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.2/lacewing-agent-0.1.2-mac-arm64.dmg',
        note: '原始大小 197,491,706 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.2'
  },
  {
    version: '0.1.1',
    tag: 'v0.1.1',
    date: '2026-11-25',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      '知识库更新与环境提示降噪优化：同步 lowcode-next 最新 dev（18cc3cca）扩展后端标准方法索引至 74 个 Handler / 565 个 Method；移除工作台常驻红色「受保护」标识，将写回二次确认调整为温和琥珀色提示。',
    highlights: [
      '同步 lowcode-next 最新 dev（18cc3cca）并重建静态知识库，新增生产领退料、条码历史与成本中心等标准方法契约',
      '标准后端方法索引扩展至 74 个 Handler、565 个 Method（覆盖 13 个业务域），继续严格隔离 custom.* 租户定制目录',
      '移除顶部常驻红色护栏横幅、左下角及输入栏红色「受保护」标识，生产/客户环境圆点改为紫罗兰色',
      '保留写回平台前的输入环境名二次确认门禁，审批卡片内标签与提示区域改为温和琥珀色风格'
    ],
    groups: [
      {
        kind: 'feat',
        label: '知识库同步与资产',
        items: [
          '拉取 lowcode-next 最新 dev（18cc3cca）并重建静态知识库，标准后端 Handler 由 68 个增至 74 个，标准 Method 由 535 个增至 565 个，新增生产领退料、条码历史与成本中心等模块契约。',
          '在 GitHub Release v0.1.1 同步发布 Windows (x64) 与 macOS (Apple Silicon) 双端安装包、增量更新元数据及 Ed25519 签名验证清单（共 10 个资产）。'
        ]
      },
      {
        kind: 'improve',
        label: '界面降噪与交互优化',
        items: [
          '移除工作区顶部常驻红色「受保护环境安全护栏」横幅、左下角环境切换按钮红底/角标以及聊天输入框底部的红色「受保护」胶囊，避免日常使用与错误提示混淆。',
          '生产与客户环境圆点调整为紫罗兰色（自动兼容迁移历史配置文件），菜单与设置页改用克制的中性灰「写回需确认」说明。',
          '保留写回、回滚及上传插件前的手动输入环境名二次确认机制，审批卡片内部标签与提示框改为温和的琥珀色警示样式。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.1-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.1 · Windows 安装包 (.exe)',
        sizeText: '175.1 MB',
        sha256: '529a47e7d6d45b5b4ac4774182c675fe2a3d513fd72fb4a88b023d61c26b7418',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.1/lacewing-agent-0.1.1-win-x64.exe',
        note: '原始大小 183,593,631 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.1-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.1 · macOS 安装包 (.dmg)',
        sizeText: '188.3 MB',
        sha256: 'bd0e421402757f4bb6bc388af1652bd53e3e8252f458c0e9325634b76ad7cd59',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.1/lacewing-agent-0.1.1-mac-arm64.dmg',
        note: '原始大小 197,495,153 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.1'
  },
  {
    version: '0.1.0',
    tag: 'v0.1.0',
    date: '2026-11-25',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      'Lacewing 正式更名与停靠式实时预览大版本发布：桌面应用全面升级为 Lacewing 与全新森林绿草蛉图标，上线三页签检查器、零重载热切换独立预览、点选 @节点、lowcode-next 后端方法知识库、自由画布工具与双层持久化记忆。',
    highlights: [
      '品牌全面升级为 Lacewing（lacewing-agent），启用全新森林绿展翅草蛉桌面图标与工作台标识',
      '右侧停靠式实时预览（三页签检查器 + 独立窗口零重载热切换）与点选页面元素自动写入 @节点',
      '390×844 移动端真机画框、适应/100% 缩放、页面自检，以及 lowcode-next 后端方法静态知识库按需检索',
      '大屏与打印标签自由画布编排、定时任务 Cron 校验配置、用户级 + 应用级双层跨会话记忆'
    ],
    groups: [
      {
        kind: 'feat',
        label: '新特性与发布资产',
        items: [
          '应用品牌、桌面图标与安装资产正式升级为 Lacewing（lacewing-agent），在 GitHub Release v0.1.0 同步发布 Windows (x64) 与 macOS (Apple Silicon) 双端安装包及 Ed25519 签名验证清单（共 10 个资产）。',
          '右侧统一检查器升级为「改动审阅 / 会话文件 / 实时预览」三页签，基于独立内存会话承载实时预览，弹出独立窗口与吸回侧栏零重载热切换不丢表单状态与请求记录。',
          '实时预览支持「点选元素」写入 @节点、桌面端「适应 / 100%」缩放、移动端 390×844 真机画框，以及「页面自检」（汇总控制台错误、运行时异常与页面截图）。',
          '接入 lowcode-next 后端方法静态知识库，按需检索触发条件、入参键、4 类返回契约与异常处理约定（严格排除租户定制包）。',
          '新增大屏 BI 像素画布与打印标签 mm 物理尺寸自由画布工具，以及应用内定时任务查询、Cron 校验与启停配置。',
          '新增双层持久化记忆系统（全局用户级与环境/应用物理隔离的应用级记忆，支持设置页可视化管理与一键撤销）。'
        ]
      },
      {
        kind: 'improve',
        label: '交互与稳定性演进',
        items: [
          '接入应用更新流程与远程插件自动停用恢复机制，更新已有远程插件时自动处理停用、替换、启用与失败回滚。',
          '接入应用数据字典创建与字典项排序草稿能力，并内置表单与表格标准布局规范。',
          '重构模型连接管理，支持 DeepSeek / OpenAI / Anthropic 与内网 HTTP/HTTPS 兼容接口、新会话默认模型及已有会话独立切模。',
          '聊天输入栏新增上下文用量与自动压缩状态条，长会话自动压缩就绪可实时感知。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.1.0-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.1.0 · Windows 安装包 (.exe)',
        sizeText: '175.1 MB',
        sha256: '42c4f74fc84b068c2ad11c06e070da8ae56a1713da09cc3523236629059c6ce9',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.0/lacewing-agent-0.1.0-win-x64.exe',
        note: '原始大小 183,591,265 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.1.0-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.1.0 · macOS 安装包 (.dmg)',
        sizeText: '188.4 MB',
        sha256: 'ea721d8a0be5a4f38d074f20213a0f403e01416f0dbe380c55717d19cb6b8ad0',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.1.0/lacewing-agent-0.1.0-mac-arm64.dmg',
        note: '原始大小 197,501,148 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.1.0'
  },
  {
    version: '0.0.12',
    tag: 'v0.0.12',
    date: '2026-11-17',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      '公开双端汇集发行版：首次在同一 Release 中同时提供 Windows x64 NSIS 安装包与 macOS Apple Silicon DMG/ZIP（共 10 个校验与更新元数据资产），用于验证从 v0.0.11 到 v0.0.12 的端到端在线检查、下载与重启覆盖更新链路。',
    highlights: [
      'Windows x64 沿用无商业证书内部发行与 Ed25519 发行清单验签，支持从 v0.0.11 在线升级至 v0.0.12',
      'macOS Apple Silicon 同步提供 v0.0.12 DMG 与独立安装助手增量更新包（含回滚保护）',
      '统一 ERP / DCP 配置内置技能入口，支持按目标版本核对五项参数'
    ],
    groups: [
      {
        kind: 'feat',
        label: '新特性与发布资产',
        items: [
          '在 GitHub Release v0.0.12 汇集发布 Windows (x64) 与 macOS (Apple Silicon) 双平台安装包、更新通道清单与 Ed25519 签名验证资产。',
          '新增并统一 ERP / DCP 配置内置技能入口，覆盖云星辰/轻智造、云星空企业版与旗舰版的五项 DCP 参数核对与 ERP_SYSTEM 暂存流程。'
        ]
      },
      {
        kind: 'improve',
        label: '体验优化',
        items: [
          '完善输入框 / 与 /skill: 快捷技能提示，当用户技能列表为空或无匹配项时明确提示前往「设置 → 本地文件」维护。',
          'Windows 内部升级复用内嵌 Ed25519 公钥校验，升级后保留原安装位置、聊天记录与本地配置。'
        ]
      },
      {
        kind: 'fix',
        label: '问题修复与验证',
        items: [
          '显式区分 Windows 内部清单验签与系统证书签名策略，禁止因证书缺失静默降级校验规则。',
          '通过真实桌面端公开源元数据探针校验：v0.0.12 线上资产与本地构建逐字节 SHA-256 一致。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.0.12-win-x64',
        platform: 'win-x64',
        label: 'Windows (x64)',
        arch: 'x64 · NSIS 安装程序',
        filename: 'Lacewing v0.0.12 · Windows 安装包 (.exe)',
        sizeText: '143.0 MB',
        sha256: 'd128ef85b7bb2e7deff30e431c8849629d6a79d6be41557289e710b93643826e',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.0.12/lacewing-agent-0.0.12-win-x64.exe',
        note: '原始大小 149,926,985 字节 · 免 Node 免导证书，支持应用内一键升级'
      },
      {
        id: 'v0.0.12-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.0.12 · macOS 安装包 (.dmg)',
        sizeText: '152.3 MB',
        sha256: 'ac4b541b1735e4c2401fed6e64703f0829055ef1af679114ec23a17131091e9d',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.0.12/lacewing-agent-0.0.12-mac-arm64.dmg',
        note: '原始大小 159,661,848 字节 · 需拖入「应用程序」再打开；暂未发布 Intel Mac 包'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.0.12'
  },
  {
    version: '0.0.11',
    tag: 'v0.0.11',
    date: '2026-11-17',
    status: 'previous',
    statusLabel: '内部验证基线',
    summary:
      'Windows x64 无证书内部发行验证基线版：由团队成员实机确认首次安装、SmartScreen 放行与基础对话工作流可用，未在 GitHub Releases 单独创建公开 Tag，后续升级能力已统一收口至公开版 v0.0.12。',
    highlights: [
      '交付并实机验证 Windows x64 安装包（149,926,897 字节 / 约 143.0 MB）首次安装可用',
      '确立基于清单验签的 Windows 更新通道契约，不要求用户额外装 Node 或导入证书',
      '内置 Ed25519 发行验签公钥，作为 Windows 在线升级至 v0.0.12 的基础版本'
    ],
    groups: [
      {
        kind: 'feat',
        label: 'Windows 无证书内部发行方案',
        items: [
          '采用 Ed25519 发行清单验签 + 标准 NSIS 当前用户覆盖安装策略，无需采购商业代码签名证书。',
          '交付校验基线：Windows x64 安装包（SHA-256: 92c7a60264b44903635fe195d9eea97c96068d24d4d096b8828cf80eb681ea09）。'
        ]
      },
      {
        kind: 'improve',
        label: '工程与说明边界',
        items: [
          '明确记录 Windows NSIS 覆盖路径不包含 macOS 独立安装助手的启动失败自动回滚能力，安装前自动保存本地资料并安全退出后台会话进程。'
        ]
      }
    ],
    assets: [],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases'
  },
  {
    version: '0.0.10',
    tag: 'v0.0.10',
    date: '2026-11-16',
    status: 'previous',
    statusLabel: '历史正式版',
    summary:
      'macOS Apple Silicon 独立安装助手实机验收版：用自研同卷事务安装助手解决无商业开发者账号下的在线升级难题，并真实跑通升级成功与新版崩溃自动回滚演练。',
    highlights: [
      '完成 macOS Apple Silicon 真实 GitHub 源在线升级与启动失败自动回滚旧版实机验收',
      '新增离线软件授权（LCREQ1. 申请码 / LCLIC1. 授权码）与本地签名校验体系',
      '上线用户自定义 Skill 管理（设置页「打开技能文件夹」）与输入框 / 快捷引用 Tag'
    ],
    groups: [
      {
        kind: 'feat',
        label: '核心交付能力',
        items: [
          'macOS 切换至独立安装助手：应用内完成 HTTPS 下载、Ed25519 验签与代码签名校验，退出后原子改名替换并在未通过健康握手时自动恢复旧版。',
          '上线离线设备授权闭环：无需连网激活服务，保护过期后的历史查看边界，插拔扩展坞与改 IP 不失效。',
          '上线设置页技能目录管理与单轮 @skill 标签注入，以及系统参数、角色与页面按钮权限配置能力。'
        ]
      },
      {
        kind: 'improve',
        label: '实机验收与数据保护',
        items: [
          '实机验证升级与回滚全过程均完整保留用户聊天记录、未提交草稿与系统加密凭据。',
          '0.0.8 及更早版本需先手动覆盖安装一次本版或 v0.0.12 基础包后方可启用应用内自动更新。'
        ]
      }
    ],
    assets: [
      {
        id: 'v0.0.10-mac-arm64',
        platform: 'mac-arm64',
        label: 'macOS (Apple Silicon)',
        arch: 'arm64 · DMG 磁盘映像',
        filename: 'Lacewing v0.0.10 · macOS 安装包 (.dmg)',
        sizeText: '180.7 MB',
        sha256: 'c5e5b2a2c2c9f3f2f7241a16712651f7c2aa31f09b2f312aaefa1e178de6e2b2',
        downloadPath:
          'https://github.com/TingLen/Lacewing-agent-release/releases/download/v0.0.10/lacewing-agent-0.0.10-mac-arm64.dmg',
        note: '原始大小 189,502,898 字节 · macOS 独立安装助手验收基础版（建议优先下载顶部最新正式版）'
      }
    ],
    releaseUrl: 'https://github.com/TingLen/Lacewing-agent-release/releases/tag/v0.0.10'
  }
];
