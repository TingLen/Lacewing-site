import { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { PixelIcon } from '../components/PixelIcons';
import { StackedShowcase } from '../components/StackedShowcase';
import {
  DRAFT_REVIEW_HIGHLIGHTS,
  DRAFT_REVIEW_SLIDES,
  HERO_SLIDES,
  HOME_FAQS,
  HOME_WORKFLOW_STEPS,
  MODEL_SKILL_HIGHLIGHTS,
  MODEL_SKILL_SLIDES,
  PREVIEW_CAPABILITIES,
  SECURITY_GUARDRAILS,
  SECURITY_SLIDES
} from '../data/features';
import { RELEASES } from '../data/releases';
import { buildDownloadUrl, detectPlatform, siteConfig } from '../data/siteConfig';
import type { PageRoute } from '../types/site';

interface HomePageProps {
  onNavigate: (route: PageRoute, anchor?: string) => void;
}

type PreviewViewMode = 'docked' | 'mobile' | 'split';

const PREVIEW_TABS: Array<{ id: PreviewViewMode; label: string }> = [
  { id: 'docked', label: '桌面停靠预览' },
  { id: 'mobile', label: '移动端 390×844 画框' },
  { id: 'split', label: '双端并排对照' }
];

export function HomePage({ onNavigate }: HomePageProps) {
  const preferredPlatform = detectPlatform();
  const latestRelease = RELEASES.find((item) => item.status === 'latest') ?? RELEASES[0];
  const preferredAsset =
    latestRelease?.assets.find((asset) => asset.platform === preferredPlatform) ??
    latestRelease?.assets.find((asset) => asset.platform === 'win-x64') ??
    latestRelease?.assets[0];

  const primaryCtaLabel =
    preferredPlatform === 'mac-arm64' ? '下载 macOS 版' : '下载 Windows 版';

  const [previewMode, setPreviewMode] = useState<PreviewViewMode>('docked');
  const previewTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const previewId = useId();

  const [openFaqId, setOpenFaqId] = useState<string | null>(HOME_FAQS[0]?.id ?? null);

  const handlePreviewKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = PREVIEW_TABS.length;
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    } else {
      return;
    }

    event.preventDefault();
    setPreviewMode(PREVIEW_TABS[nextIndex].id);
    previewTabRefs.current[nextIndex]?.focus();
  };

  const activePreviewTabIndex = PREVIEW_TABS.findIndex((tab) => tab.id === previewMode);

  return (
    <div>
      {/* Section 1：全出血深松青建筑 Hero（从 y = 0 贯通无边框顶栏之后） */}
      <section
        data-hero-surface
        className="lw-hero-surface pt-24 pb-16 sm:pt-[104px] sm:pb-20 lg:pb-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="lw-hero-title text-balance text-[var(--lw-dark-ink)]">
              用对话搭建页面，确认后再安全写回
            </h1>

            <p className="lw-body text-balance mx-auto mt-5 max-w-2xl text-[var(--lw-dark-ink-muted)]">
              在桌面端生成 LC-IDE 本地草稿，通过停靠预览核对真实效果，经人工审批写入目标环境。
            </p>

            <div className="mt-7 flex flex-col items-center gap-3">
              {preferredAsset ? (
                <a
                  href={buildDownloadUrl(preferredAsset.downloadPath)}
                  download={preferredAsset.filename}
                  className="lw-btn lw-btn-bright"
                >
                  <PixelIcon name="download" size={18} />
                  <span>{primaryCtaLabel}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('/downloads')}
                  className="lw-btn lw-btn-bright"
                >
                  <PixelIcon name="download" size={18} />
                  <span>下载桌面客户端</span>
                </button>
              )}

              <p className="lw-sm lw-tabular text-balance text-[var(--lw-dark-ink-subtle)]">
                {siteConfig.latestVersion} 正式版，支持 Windows (x64) 与 macOS (Apple Silicon)
              </p>
            </div>
          </div>

          {/* 首屏宽幅交互式工作台舞台 */}
          <div className="mt-8 sm:mt-10">
            <StackedShowcase
              slides={HERO_SLIDES}
              surface="dark"
              captionAlign="center"
              controlsPosition="top"
              aspectClassName="aspect-[2608/1700]"
              eagerFirst
              ariaLabel="切换首页工作台主视图"
            />
          </div>
        </div>
      </section>

      {/* Section 2：幕 1 冷银浅底非对称 4:8 编排（改动审阅与双主题） */}
      <section id="features" className="scroll-mt-20 bg-[var(--lw-bg)] py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <h2 className="lw-heading text-[var(--lw-ink)]">
                每处改动先入本地草稿，核对清晰再提交
              </h2>
              <p className="lw-body mt-4 max-w-[65ch] text-[var(--lw-ink-muted)]">
                读取当前环境的页面组与实体模型后，所有修改先沉淀为可审阅的本地草稿与清晰差异清单，并支持浅色工作台与暗夜模式随时切换。
              </p>

              <div className="mt-8 space-y-5">
                {DRAFT_REVIEW_HIGHLIGHTS.map((item) => (
                  <div key={item.id} className="lw-hairline-t pt-4">
                    <h3 className="lw-subheading text-[var(--lw-ink)]">{item.title}</h3>
                    <p className="lw-body mt-1.5 text-[var(--lw-ink-muted)]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              <StackedShowcase
                slides={DRAFT_REVIEW_SLIDES}
                surface="light"
                captionAlign="left"
                controlsPosition="top"
                aspectClassName="aspect-[2608/1700]"
                ariaLabel="切换改动审阅工作台外观"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3：幕 2 纯白展板全幅 12 列双端预览大舞台 */}
      <section className="lw-hairline-t bg-[var(--lw-surface)] py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h2 className="lw-heading text-[var(--lw-ink)]">
                边改边看真机效果，桌面与手机同屏核验
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="lw-body max-w-[65ch] text-[var(--lw-ink-muted)]">
                无需先把草稿提交到线上环境，在对话旁即可实时渲染当前修改后的真实页面；自由切换桌面停靠与 390×844 手机画框，第一时间确认布局与交互细节。
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-5">
            <div className="flex justify-start">
              <div
                className="lw-segmented grid w-full grid-cols-1 sm:inline-flex sm:w-auto"
                role="tablist"
                aria-label="切换桌面与移动端实时预览视角"
              >
                {PREVIEW_TABS.map((tab, index) => {
                  const selected = tab.id === previewMode;
                  return (
                    <button
                      key={tab.id}
                      ref={(element) => {
                        previewTabRefs.current[index] = element;
                      }}
                      id={`${previewId}-tab-${index}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`${previewId}-panel`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setPreviewMode(tab.id)}
                      onKeyDown={(event) => handlePreviewKeyDown(event, index)}
                      className="lw-segmented-item w-full sm:w-auto"
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              id={`${previewId}-panel`}
              role="tabpanel"
              aria-labelledby={`${previewId}-tab-${activePreviewTabIndex}`}
            >
              {previewMode === 'split' ? (
                <div className="lw-stage-fade grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <figure className="m-0 flex flex-col gap-3">
                    <div className="lw-shot-frame">
                      <div className="aspect-[2608/1700] w-full overflow-hidden bg-white">
                        <img
                          src="/screenshots/feat-preview-docked.png"
                          alt="Lacewing 桌面停靠实时预览，渲染采购订单列表本地草稿"
                          loading="lazy"
                          decoding="async"
                          className="block h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>
                    <figcaption className="lw-sm text-[var(--lw-ink-subtle)]">
                      桌面端停靠实时预览，采购订单列表草稿即改即看
                    </figcaption>
                  </figure>

                  <figure className="m-0 flex flex-col gap-3">
                    <div className="lw-shot-frame">
                      <div className="aspect-[2608/1700] w-full overflow-hidden bg-white">
                        <img
                          src="/screenshots/feat-preview-mobile.png"
                          alt="Lacewing 移动端 390×844 真机画框预览，渲染入库质检确认单"
                          loading="lazy"
                          decoding="async"
                          className="block h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>
                    <figcaption className="lw-sm text-[var(--lw-ink-subtle)]">
                      移动端 390×844 真机画框，同步核验入库质检确认单卡片与底部动作
                    </figcaption>
                  </figure>
                </div>
              ) : (
                <div className="lw-shot-frame">
                  <div className="aspect-[2608/1700] w-full overflow-hidden bg-white">
                    <img
                      key={previewMode}
                      src={
                        previewMode === 'docked'
                          ? '/screenshots/feat-preview-docked.png'
                          : '/screenshots/feat-preview-mobile.png'
                      }
                      alt={
                        previewMode === 'docked'
                          ? 'Lacewing 桌面停靠实时预览，在对话旁直接渲染采购订单列表本地草稿'
                          : 'Lacewing 移动端 390×844 真机画框预览，检查入库质检确认单卡片与扫码布局'
                      }
                      loading="lazy"
                      decoding="async"
                      className="lw-stage-fade block h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {PREVIEW_CAPABILITIES.map((item) => (
              <div key={item.id} className="lw-hairline-t pt-5">
                <h3 className="lw-subheading text-[var(--lw-ink)]">{item.title}</h3>
                <p className="lw-body mt-2 text-[var(--lw-ink-muted)]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4：幕 3 全出血深松青沉浸带（多环境隔离与受保护安全防呆） */}
      <section className="lw-dark-band py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <StackedShowcase
                slides={SECURITY_SLIDES}
                surface="dark"
                captionAlign="left"
                controlsPosition="top"
                aspectClassName="aspect-[16/10]"
                ariaLabel="切换受保护环境二次确认与多环境隔离面板"
              />
            </div>

            <div className="lg:col-span-5">
              <h2 className="lw-heading text-[var(--lw-dark-ink)]">
                多环境严格隔离，生产写回先输名确认
              </h2>
              <p className="lw-body mt-4 max-w-[65ch] text-[var(--lw-dark-ink-muted)]">
                常规测试环境保持低噪安静，而触及受保护的客户生产环境时主动提高确认门槛，把系统稳定性与最终落笔权留在团队手里。
              </p>

              <div className="mt-8 space-y-5">
                {SECURITY_GUARDRAILS.map((item) => (
                  <div key={item.id} className="lw-hairline-dark-t pt-4">
                    <h3 className="lw-subheading text-[var(--lw-dark-ink)]">{item.title}</h3>
                    <p className="lw-body mt-1.5 text-[var(--lw-dark-ink-muted)]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5：幕 4 冷银浅底模型自由接入、本地技能与四步受控流程 */}
      <section className="bg-[var(--lw-bg)] py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="lw-heading text-[var(--lw-ink)]">
                接入任意兼容模型，把团队规范存进本地技能
              </h2>
              <p className="lw-body mt-4 max-w-[65ch] text-[var(--lw-ink-muted)]">
                不受单一供应商绑定，也不必每次重复粘贴长段规则。将模型接入配置与团队开发约定沉淀在本地，让每次会话直接沿用统一标准。
              </p>

              <div className="mt-8 space-y-5">
                {MODEL_SKILL_HIGHLIGHTS.map((item) => (
                  <div key={item.id} className="lw-hairline-t pt-4">
                    <h3 className="lw-subheading text-[var(--lw-ink)]">{item.title}</h3>
                    <p className="lw-body mt-1.5 text-[var(--lw-ink-muted)]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <StackedShowcase
                slides={MODEL_SKILL_SLIDES}
                surface="light"
                captionAlign="left"
                controlsPosition="top"
                aspectClassName="aspect-[16/10]"
                ariaLabel="切换多模型供应商连接与本地技能目录视图"
              />
            </div>
          </div>

          {/* 真实的四步先后受控执行链路 */}
          <div className="lw-hairline-t mt-16 pt-12 lg:mt-20 lg:pt-14">
            <ol className="m-0 grid list-none grid-cols-1 gap-8 p-0 sm:grid-cols-2 lg:grid-cols-4">
              {HOME_WORKFLOW_STEPS.map((item) => (
                <li key={item.step} className="flex flex-col">
                  <span className="lw-sm lw-tabular font-semibold text-[var(--lw-accent)]">
                    {item.step}
                  </span>
                  <h3 className="lw-subheading mt-2 text-[var(--lw-ink)]">{item.title}</h3>
                  <p className="lw-body mt-2 text-[var(--lw-ink-muted)]">{item.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Section 6：纯白展板高频问题区 */}
      <section
        id="faq"
        className="lw-hairline-t scroll-mt-20 bg-[var(--lw-surface)] py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="lw-heading text-[var(--lw-ink)]">安装与使用常见问题</h2>
            <p className="lw-body mt-4 text-[var(--lw-ink-muted)]">
              涵盖首次安装放行、离线许可证激活、远程插件依赖环境、自定义技能与运行日志查找路径。
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/guide')}
              className="lw-link lw-body mt-6"
            >
              <span>查看完整使用指南</span>
              <PixelIcon name="arrow-right" size={16} />
            </button>
          </div>

          <div className="lw-hairline-b lg:col-span-8">
            {HOME_FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              const panelId = `home-faq-panel-${item.id}`;
              return (
                <div key={item.id} className="lw-hairline-t">
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left"
                    >
                      <span className="lw-subheading text-[var(--lw-ink)]">{item.question}</span>
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center text-[var(--lw-ink-subtle)]"
                        aria-hidden="true"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          className={`transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
                        >
                          <path d="M8 3.25v9.5" />
                          <path d="M3.25 8h9.5" />
                        </svg>
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div id={panelId} className="pb-6 pr-8">
                      <p className="lw-body max-w-[65ch] text-[var(--lw-ink-muted)]">
                        {item.answer}
                      </p>
                      {item.guideAnchor && (
                        <button
                          type="button"
                          onClick={() => onNavigate('/guide', item.guideAnchor)}
                          className="lw-link lw-sm mt-3"
                        >
                          <span>查看对应操作说明</span>
                          <PixelIcon name="arrow-right" size={14} />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7：建筑极简收束带 */}
      <section className="lw-hairline-t bg-[var(--lw-surface-muted)] py-16 lg:py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="lw-heading text-[var(--lw-ink)]">从一次可控的草稿改动开始</h2>
            <p className="lw-body lw-tabular mt-2 text-[var(--lw-ink-muted)]">
              {siteConfig.latestVersion} 正式版已发布，提供 Windows (x64) 与 macOS (Apple Silicon) 安装包。
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/downloads')}
            className="lw-btn lw-btn-primary w-full shrink-0 sm:w-auto"
          >
            <span>前往下载页</span>
            <PixelIcon name="arrow-right" size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}
