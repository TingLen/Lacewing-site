import type { ShowcaseSlide } from '../components/StackedShowcase';
import type { FaqItem, WorkflowStep } from '../types/site';
import { siteConfig } from './siteConfig';

export interface HomeHighlightItem {
  id: string;
  title: string;
  detail: string;
}

export const HERO_SLIDES: ShowcaseSlide[] = [
  {
    src: '/screenshots/feat-changes-light.png',
    alt: 'Lacewing 浅色工作台主界面，展示自然语言对话协作、工具执行步骤与右侧改动审阅面板',
    label: '改动审阅',
    tone: 'light'
  },
  {
    src: '/screenshots/feat-preview-docked.png',
    alt: 'Lacewing 桌面停靠实时预览界面，在对话旁直接渲染采购订单列表本地草稿',
    label: '停靠预览',
    tone: 'light'
  },
  {
    src: '/screenshots/feat-chat-dark.png',
    alt: 'Lacewing 暗夜模式工作台界面，展示待确认提示、思考过程与未提交修改列表',
    label: '暗夜模式',
    tone: 'dark'
  },
  {
    src: '/screenshots/hero-workbench.png',
    alt: 'Lacewing 桌面工作台新建会话界面，包含应用工作区侧栏、环境标识与聚焦输入框',
    label: '工作台概览',
    tone: 'light',
    fit: 'contain'
  }
];

export const DRAFT_REVIEW_SLIDES: ShowcaseSlide[] = [
  {
    src: '/screenshots/feat-changes-light.png',
    alt: 'Lacewing 浅色工作台改动审阅面板，展示采购订单列表与详情抽屉的待提交差异摘要',
    label: '浅色工作台',
    tone: 'light'
  },
  {
    src: '/screenshots/feat-chat-dark.png',
    alt: 'Lacewing 暗夜模式工作台，清晰展示工具调用耗时、思考步骤与未提交改动清单',
    label: '暗夜模式',
    tone: 'dark'
  }
];

export const DRAFT_REVIEW_HIGHLIGHTS: HomeHighlightItem[] = [
  {
    id: 'changeset-diff',
    title: '改动队列与 Diff 审阅',
    detail:
      '页面字段、查询区布局与按钮权限变更自动归入右侧待提交队列，支持展开结构化差异逐项核对，避免盲目覆盖。'
  },
  {
    id: 'inline-js-lint',
    title: '9 类在线 JS 静态校验',
    detail:
      '覆盖区块、表格列、工具栏按钮、表单字段、详情卡片与动态值映射等脚本位点，写回前自动校验语法与上下文成员。'
  },
  {
    id: 'readonly-side-chat',
    title: '划词只读旁路追问',
    detail:
      '阅读长回复或代码说明时可直接划词发起只读旁路追问，厘清业务细节的同时保持主线草稿不被打断。'
  }
];

export const PREVIEW_CAPABILITIES: HomeHighlightItem[] = [
  {
    id: 'detached-preview',
    title: '独立窗口零重载热切换',
    detail:
      '实时预览可随时从右侧面板弹出为独立窗口，在双屏核对复杂表格或长表单时保持草稿状态不刷新。'
  },
  {
    id: 'element-picker-guard',
    title: '点选元素引用与三层防写护栏',
    detail:
      '直接在预览画面点选页面组件带入对话微调，同时拦截预览里的页面结构保存请求，确保只看不误写。'
  },
  {
    id: 'network-backend-kb',
    title: '请求录制联查后端方法知识库',
    detail:
      '预览内触发接口异常时自动记录请求参数，并对照内置后端方法规则与入参约定迅速定位根因。'
  }
];

export const SECURITY_SLIDES: ShowcaseSlide[] = [
  {
    src: '/screenshots/feat-confirm-guard.png',
    alt: '受保护客户生产环境提交确认卡片，需手工输入完整环境名称方可确认写入',
    label: '生产环境输名确认',
    tone: 'light'
  },
  {
    src: '/screenshots/feat-sidebar-env.png',
    alt: '工作台左下角多环境隔离切换面板，区分测试、UAT 与受保护生产环境',
    label: '多环境隔离面板',
    tone: 'dark'
  }
];

export const SECURITY_GUARDRAILS: HomeHighlightItem[] = [
  {
    id: 'draft-first-rollback',
    title: '草稿先于写入，支持 5 秒撤销与快照回滚',
    detail:
      '写回前自动留存提交快照并检测页面基线冲突，防止覆盖他人改动；会话、记忆与附件等轻量删除提供 5 秒快捷撤销条。'
  },
  {
    id: 'local-credential-vault',
    title: '凭据加密留存本机，绝不进入模型上下文',
    detail:
      '各部署环境的登录 Token 与模型密钥仅加密保存在系统安全存储区，由本机主进程代发请求，对话过程完全隔离。'
  },
  {
    id: 'protected-env-confirm',
    title: '受保护环境手工输全名二次确认',
    detail:
      '测试、UAT 与客户生产环境各自独立。向受保护环境提交变更时，必须手工完整输入目标环境名才能解锁写入。'
  }
];

export const MODEL_SKILL_SLIDES: ShowcaseSlide[] = [
  {
    src: '/screenshots/feat-models-settings.png',
    alt: '工作台模型设置面板，支持选择默认模型并配置 DeepSeek、OpenAI、Anthropic 与团队内网模型网关',
    label: '多模型连接设置',
    tone: 'light'
  },
  {
    src: '/screenshots/feat-skills-memory.png',
    alt: '工作台本地文件与用户技能目录面板，支持一键打开技能文件夹并重新扫描团队规范',
    label: '本地技能目录',
    tone: 'light'
  }
];

export const MODEL_SKILL_HIGHLIGHTS: HomeHighlightItem[] = [
  {
    id: 'multi-provider-memory',
    title: '多供应商模型与双层持久化记忆',
    detail:
      '支持 DeepSeek、OpenAI、Anthropic 及团队自建兼容网关，不同会话可独立切换模型，并沉淀用户级与应用级记忆。'
  },
  {
    id: 'local-skill-folder',
    title: '一键打开技能目录，按单轮斜杠引用',
    detail:
      '在设置面板直接打开本地技能文件夹维护团队规范文档，聊天输入斜杠命令即可单轮按需引入，复用清晰不串味。'
  }
];

export const HOME_WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '1',
    title: '读取现状与规则',
    detail:
      '按当前授权环境只读获取页面结构、实体字段、系统配置与后端方法规则，不贸然触发写入。'
  },
  {
    step: '2',
    title: '生成本地草稿',
    detail:
      '在本地会话工作区生成页面改动集、后台参数暂存稿或插件源码修改，随时追问继续调整。'
  },
  {
    step: '3',
    title: '预览校验与 Diff',
    detail:
      '完成脚本静态编译、权限点核验与基线比对，在右侧实时预览与结构化 Diff 中逐项核查。'
  },
  {
    step: '4',
    title: '人工确认写回',
    detail:
      '由你点击确认后才触发快照备份与受控写回；若遇中断或报错，支持续传、回滚或保留现状。'
  }
];

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'faq-install-gate',
    question: '首次打开软件被 Windows 或 macOS 系统安全拦截怎么办？',
    answer:
      '当前内部发行包暂未采购商业代码签名证书。Windows 如遇 SmartScreen 提示，点击「更多信息」后选择「仍要运行」即可直接安装，无需手动导入证书；macOS 请先把 DMG 中的应用拖入「应用程序」文件夹再打开，若提示无法验证开发者，在「系统设置 → 隐私与安全性」点击「仍要打开」即可放行。',
    guideAnchor: 'install'
  },
  {
    id: 'faq-license-renew',
    question: '离线许可证如何申请、到期续期或更换电脑？',
    answer: `打开「设置 → 许可证」生成以 LCREQ1. 开头的设备申请码，发给 ${siteConfig.adminContactPlaceholder} 签发后，将收到的 LCLIC1. 授权码粘贴激活即可，全程无需重启应用。日常插拔扩展坞或切换网络 IP 不会触发重新绑定；仅在重装系统、换新电脑或授权临期续期时需重新生成申请码。许可证过期后仍可查看历史会话、本地草稿与文件。`,
    guideAnchor: 'license'
  },
  {
    id: 'faq-plugin-env',
    question: '使用远程前端插件开发功能需要提前配置什么本机环境？',
    answer:
      '普通页面配置、参数与权限管理开箱即用，无需本机额外依赖。只有当你需要使用远程前端插件的源码编辑、类型检查与打包能力时，本机才需要预先安装 Node.js >= 22.19 与 pnpm，以便在受控工作区内执行工程构建与单文件检查。',
    guideAnchor: 'plugins'
  },
  {
    id: 'faq-custom-skill',
    question: '如何编写团队自定义技能，并在输入框里快捷引用？',
    answer:
      '打开客户端「设置 → 本地文件」点击「打开文件夹」，即可直接跳转到系统的用户技能目录，无需手动寻找隐藏路径。在里面为每个技能新建子目录并放入带 name 与 description 头部元信息的 SKILL.md，回到客户端点击「重新扫描」，即可在聊天框键入斜杠搜索并按需引用。',
    guideAnchor: 'skills'
  },
  {
    id: 'faq-logs-feedback',
    question: '遇到接口报错或流程卡住时，去哪里找运行日志并联系排查？',
    answer: `无需手敲命令行或翻找隐藏目录。直接在主界面右侧检查器切换到「会话文件」点击「打开会话文件夹」，或在「设置 → 本地文件」点击「在资源管理器中显示」（macOS 为「在访达中显示」），即可找到对应日期的运行日志（已自动遮掩密钥信息并保留 30 天），连同报错截图发往 ${siteConfig.teamContactPlaceholder} 协同定位。`,
    guideAnchor: 'troubleshoot'
  }
];
