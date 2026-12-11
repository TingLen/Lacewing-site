import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { PixelIcon } from '../components/PixelIcons';
import { GUIDE_SECTIONS } from '../data/guideData';
import { copyTextToClipboard, detectPlatform, siteConfig } from '../data/siteConfig';
import type { PageRoute } from '../types/site';

interface GuidePageProps {
  initialAnchor?: string;
  onNavigate: (route: PageRoute, anchor?: string) => void;
}

function getScrollBehavior(): ScrollBehavior {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'smooth';
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

export function GuidePage({ initialAnchor, onNavigate }: GuidePageProps) {
  const [activeId, setActiveId] = useState<string>(initialAnchor || GUIDE_SECTIONS[0].id);
  const [osTab, setOsTab] = useState<'win' | 'mac'>(() =>
    detectPlatform() === 'mac-arm64' ? 'mac' : 'win'
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!initialAnchor) return;
    setActiveId(initialAnchor);
    const el = document.getElementById(initialAnchor);
    if (el) {
      el.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
    }
  }, [initialAnchor]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const elements = GUIDE_SECTIONS.map((sec) => document.getElementById(sec.id)).filter(
      (node): node is HTMLElement => node !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-96px 0px -65% 0px',
        threshold: 0
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectSection = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
    }
  };

  const handleCopyCode = async (key: string, text: string) => {
    const ok = await copyTextToClipboard(text);
    if (!ok) return;
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    setCopiedKey(key);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedKey(null);
      copyTimerRef.current = null;
    }, 1800);
  };

  const handleOsTabKeyDown = (event: KeyboardEvent<HTMLDivElement>, sectionId: string) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'Home' && event.key !== 'End') {
      return;
    }
    event.preventDefault();
    const nextTab: 'win' | 'mac' =
      event.key === 'Home' ? 'win' : event.key === 'End' ? 'mac' : osTab === 'win' ? 'mac' : 'win';
    setOsTab(nextTab);
    document.getElementById(`${sectionId}-tab-${nextTab}`)?.focus();
  };

  return (
    <div className="pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-x-16 lg:gap-y-0">
        {/* 文档抬头：移动端居首，桌面端落位右侧首行 */}
        <header className="lw-hairline-b max-w-3xl pb-8 lg:col-start-2 lg:row-start-1">
          <h1 className="lw-page-title text-balance text-[var(--lw-ink)]">Lacewing 使用指南</h1>
          <p className="lw-body mt-4 max-w-[65ch] text-[var(--lw-ink-muted)]">
            面向 LC-IDE 应用开发者与管理员，涵盖安装放行、离线授权、模型与环境配置、停靠预览排错、团队 Skill 管理及明确能力边界。
          </p>
        </header>

        {/* 左侧粘性目录：移动端紧随主标题下方，桌面端左侧通栏粘性吸附 */}
        <aside className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div className="lg:sticky lg:top-24">
            <div className="lw-sm mb-3 font-semibold text-[var(--lw-ink)]">目录</div>
            <nav
              className="lw-scroll flex flex-row gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
              aria-label="使用指南章节目录"
            >
              {GUIDE_SECTIONS.map((sec) => {
                const selected = sec.id === activeId;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => handleSelectSection(sec.id)}
                    aria-current={selected ? 'location' : undefined}
                    className={`lw-sm shrink-0 cursor-pointer border-b-2 px-3 py-2 text-left transition-colors duration-150 lg:border-b-0 lg:border-l-2 lg:py-1.5 ${
                      selected
                        ? 'border-[var(--lw-accent)] font-semibold text-[var(--lw-ink)]'
                        : 'border-transparent text-[var(--lw-ink-muted)] hover:text-[var(--lw-ink)]'
                    }`}
                  >
                    {sec.navTitle}
                  </button>
                );
              })}
            </nav>

            <div className="lw-hairline-t lw-sm mt-8 hidden pt-5 text-[var(--lw-ink-subtle)] lg:block">
              <p>
                遇到复杂权限报错或无法激活？请在客户端设置或会话文件打开运行日志，联系 {siteConfig.teamContactPlaceholder}。
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/downloads')}
                className="lw-link lw-sm mt-3"
              >
                <span>前往下载页</span>
                <PixelIcon name="arrow-right" size={14} />
              </button>
            </div>
          </div>
        </aside>

        {/* 右侧文档阅读列：正文段落严控 65ch，双栏对照与代码块在 3xl 内舒展排布 */}
        <div className="min-w-0 max-w-3xl lg:col-start-2 lg:row-start-2">
          <div className="mt-2 space-y-14 lg:mt-10">
            {GUIDE_SECTIONS.map((section, idx) => (
              <article
                key={section.id}
                id={section.id}
                className={`scroll-mt-24 ${idx > 0 ? 'lw-hairline-t pt-12' : ''}`}
              >
                <h2 className="lw-heading text-[var(--lw-ink)]">{section.title}</h2>

                <p className="lw-body mt-4 max-w-[65ch] text-[var(--lw-ink-muted)]">
                  {section.lead}
                </p>

                {section.paragraphs && section.paragraphs.length > 0 && (
                  <div className="mt-4 max-w-[65ch] space-y-4">
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="lw-body text-[var(--lw-ink-muted)]">
                        {p}
                      </p>
                    ))}
                  </div>
                )}

                {/* Windows / macOS 分平台安装放行面板（单层无嵌套） */}
                {section.osTabs && (
                  <div className="lw-panel mt-7 p-6 sm:p-7">
                    <div
                      className="lw-segmented grid w-full grid-cols-1 sm:inline-flex sm:w-auto"
                      role="tablist"
                      aria-label="选择操作系统查看安装步骤"
                      onKeyDown={(event) => handleOsTabKeyDown(event, section.id)}
                    >
                      <button
                        id={`${section.id}-tab-win`}
                        type="button"
                        role="tab"
                        aria-selected={osTab === 'win'}
                        aria-controls={`${section.id}-panel-win`}
                        tabIndex={osTab === 'win' ? 0 : -1}
                        onClick={() => setOsTab('win')}
                        className="lw-segmented-item w-full justify-center sm:w-auto"
                      >
                        <PixelIcon name="windows" size={15} />
                        <span>{section.osTabs.win.title}</span>
                      </button>

                      <button
                        id={`${section.id}-tab-mac`}
                        type="button"
                        role="tab"
                        aria-selected={osTab === 'mac'}
                        aria-controls={`${section.id}-panel-mac`}
                        tabIndex={osTab === 'mac' ? 0 : -1}
                        onClick={() => setOsTab('mac')}
                        className="lw-segmented-item w-full justify-center sm:w-auto"
                      >
                        <PixelIcon name="apple" size={15} />
                        <span>{section.osTabs.mac.title}</span>
                      </button>
                    </div>

                    <div
                      id={`${section.id}-panel-${osTab}`}
                      role="tabpanel"
                      aria-labelledby={`${section.id}-tab-${osTab}`}
                      className="mt-6"
                    >
                      <ol className="space-y-3.5">
                        {(osTab === 'win' ? section.osTabs.win : section.osTabs.mac).steps.map(
                          (stepText, sIdx) => (
                            <li
                              key={sIdx}
                              className="lw-body flex items-start gap-3 text-[var(--lw-ink-muted)]"
                            >
                              <span className="lw-tabular shrink-0 font-semibold text-[var(--lw-accent)]">
                                {sIdx + 1}.
                              </span>
                              <span>{stepText}</span>
                            </li>
                          )
                        )}
                      </ol>

                      <p className="lw-hairline-t lw-sm mt-5 pt-4 text-[var(--lw-ink-subtle)]">
                        {(osTab === 'win' ? section.osTabs.win : section.osTabs.mac).note}
                      </p>
                    </div>
                  </div>
                )}

                {/* 要点条目 */}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-6 max-w-[65ch] space-y-3.5">
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="lw-body flex items-start gap-3 text-[var(--lw-ink-muted)]"
                      >
                        <span
                          className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--lw-accent)]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* 代码与模板块 */}
                {section.codeBlocks &&
                  section.codeBlocks.map((block, cIdx) => {
                    const key = `${section.id}-${cIdx}`;
                    const copied = copiedKey === key;
                    return (
                      <div key={key} className="lw-code-block mt-7">
                        <div className="lw-hairline-b lw-sm flex items-center justify-between gap-4 px-4 py-2.5 text-[var(--lw-ink-muted)]">
                          <span className="font-medium text-[var(--lw-ink)]">
                            {block.title || '示例模板'}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyCode(key, block.code)}
                            className="lw-link lw-sm shrink-0"
                          >
                            <PixelIcon name={copied ? 'check' : 'copy'} size={14} />
                            <span>{copied ? '已复制' : '复制内容'}</span>
                          </button>
                        </div>
                        <pre className="lw-scroll lw-mono lw-sm overflow-x-auto p-4 text-[var(--lw-ink)]">
                          <code className="lw-mono">{block.code}</code>
                        </pre>
                      </div>
                    );
                  })}

                {/* 能力边界双栏比较 */}
                {section.boundaryCompare && (
                  <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
                    <div className="lw-hairline-t pt-5">
                      <h3 className="lw-subheading text-[var(--lw-accent)]">
                        {section.boundaryCompare.goodTitle}
                      </h3>
                      <ul className="mt-4 space-y-3.5">
                        {section.boundaryCompare.goodItems.map((item, i) => (
                          <li
                            key={i}
                            className="lw-body flex items-start gap-2.5 text-[var(--lw-ink-muted)]"
                          >
                            <PixelIcon
                              name="check"
                              size={16}
                              className="mt-1.5 text-[var(--lw-accent)]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lw-hairline-t pt-5">
                      <h3 className="lw-subheading text-[var(--lw-danger)]">
                        {section.boundaryCompare.limitTitle}
                      </h3>
                      <ul className="mt-4 space-y-3.5">
                        {section.boundaryCompare.limitItems.map((item, i) => (
                          <li
                            key={i}
                            className="lw-body flex items-start gap-2.5 text-[var(--lw-ink-muted)]"
                          >
                            <PixelIcon
                              name="close"
                              size={16}
                              className="mt-1.5 text-[var(--lw-danger)]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* 左竖线提示块 */}
                {section.callout && (
                  <div
                    className={`lw-callout mt-7 max-w-[65ch] ${
                      section.callout.tone === 'warn' ? 'lw-callout-warn' : ''
                    }`}
                  >
                    <div className="lw-subheading text-[var(--lw-ink)]">
                      {section.callout.title}
                    </div>
                    <p className="lw-body mt-1.5 text-[var(--lw-ink-muted)]">
                      {section.callout.body}
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>

          <div className="lw-hairline-t lw-sm mt-14 pt-6 text-[var(--lw-ink-subtle)] lg:hidden">
            <p>
              遇到复杂权限报错或无法激活？请在客户端打开运行日志，联系 {siteConfig.teamContactPlaceholder}。
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/downloads')}
              className="lw-link lw-sm mt-3"
            >
              <span>前往下载页</span>
              <PixelIcon name="arrow-right" size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
