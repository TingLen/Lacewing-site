import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, KeyboardEvent } from 'react';
import { PixelIcon } from '../components/PixelIcons';
import { RELEASES } from '../data/releases';
import { buildDownloadUrl, copyTextToClipboard, siteConfig } from '../data/siteConfig';
import type { PageRoute } from '../types/site';

interface ChangelogPageProps {
  onNavigate: (route: PageRoute, anchor?: string) => void;
}

type ReleaseScope = 'all' | 'recent';

const RECENT_RELEASE_COUNT = 5;

function getScrollBehavior(): ScrollBehavior {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'smooth';
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

function formatArchDisplay(arch: string): string {
  return arch.replace(/\s*·\s*/g, ' / ');
}

export function ChangelogPage({ onNavigate }: ChangelogPageProps) {
  const [scope, setScope] = useState<ReleaseScope>('all');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const visibleReleases =
    scope === 'recent' ? RELEASES.slice(0, RECENT_RELEASE_COUNT) : RELEASES;

  const handleCopySha = async (id: string, sha: string) => {
    const ok = await copyTextToClipboard(sha);
    if (!ok) return;
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    setCopiedId(id);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId(null);
      copyTimerRef.current = null;
    }, 1800);
  };

  const handleJumpVersion = (event: ChangeEvent<HTMLSelectElement>) => {
    const tag = event.target.value;
    setSelectedTag(tag);
    if (!tag) return;

    const targetIndex = RELEASES.findIndex((item) => item.tag === tag);
    const needsExpand = scope === 'recent' && targetIndex >= RECENT_RELEASE_COUNT;
    if (needsExpand) {
      setScope('all');
    }

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const targetEl = document.getElementById(`release-${tag}`);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
        }
      });
    });
  };

  const handleScopeKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (
      event.key !== 'ArrowLeft' &&
      event.key !== 'ArrowRight' &&
      event.key !== 'Home' &&
      event.key !== 'End'
    ) {
      return;
    }
    event.preventDefault();
    const nextScope: ReleaseScope =
      event.key === 'Home'
        ? 'all'
        : event.key === 'End'
        ? 'recent'
        : scope === 'all'
        ? 'recent'
        : 'all';
    setScope(nextScope);
    document.getElementById(`changelog-scope-${nextScope}`)?.focus();
  };

  return (
    <div className="pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <header>
          <h1 className="lw-page-title text-balance text-[var(--lw-ink)]">版本更新日志</h1>
          <p className="lw-body lw-tabular mt-4 max-w-[65ch] text-[var(--lw-ink-muted)]">
            按版本完整记录每一代正式版的改动细节、双端安装包与 SHA-256 校验摘要。当前推荐下载 {siteConfig.latestVersion}。
          </p>

          {/* 轻量筛选与版本快速跳转 */}
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="lw-segmented grid w-full grid-cols-2 sm:inline-flex sm:w-auto"
              role="tablist"
              aria-label="筛选显示的版本数量"
              onKeyDown={handleScopeKeyDown}
            >
              <button
                id="changelog-scope-all"
                type="button"
                role="tab"
                aria-selected={scope === 'all'}
                tabIndex={scope === 'all' ? 0 : -1}
                onClick={() => setScope('all')}
                className="lw-segmented-item lw-tabular w-full sm:w-auto"
              >
                全部版本（{RELEASES.length}）
              </button>
              <button
                id="changelog-scope-recent"
                type="button"
                role="tab"
                aria-selected={scope === 'recent'}
                tabIndex={scope === 'recent' ? 0 : -1}
                onClick={() => setScope('recent')}
                className="lw-segmented-item lw-tabular w-full sm:w-auto"
              >
                近期 {RECENT_RELEASE_COUNT} 版
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label htmlFor="changelog-version-jump" className="sr-only">
                快速跳转至指定版本
              </label>
              <select
                id="changelog-version-jump"
                value={selectedTag}
                onChange={handleJumpVersion}
                className="lw-select lw-tabular"
              >
                <option value="">按版本号快速跳转</option>
                {RELEASES.map((release) => (
                  <option key={release.tag} value={release.tag}>
                    {release.tag}（{release.date}）
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => onNavigate('/downloads')}
                className="lw-link lw-sm"
              >
                <span>前往下载页</span>
                <PixelIcon name="arrow-right" size={14} />
              </button>
            </div>
          </div>
        </header>

        {/* 纯排版层级时间线 */}
        <div className="mt-10 space-y-12">
          {visibleReleases.map((release) => {
            const isLatest = release.status === 'latest';
            const isUpcoming = release.status === 'upcoming';

            return (
              <article
                key={release.tag}
                id={`release-${release.tag}`}
                className="lw-hairline-t scroll-mt-24 pt-12"
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                  {/* 左侧纯排版元信息（零胶囊徽章） */}
                  <div className="md:col-span-4">
                    <div className="lw-subheading lw-tabular text-[var(--lw-ink)]">
                      {release.tag}
                    </div>
                    <div className="lw-sm lw-tabular mt-1 text-[var(--lw-ink-subtle)]">
                      {release.date}
                    </div>
                    <div
                      className={`lw-sm mt-2 ${
                        isLatest
                          ? 'font-semibold text-[var(--lw-accent)]'
                          : isUpcoming
                          ? 'font-semibold text-[var(--lw-warn)]'
                          : 'text-[var(--lw-ink-subtle)]'
                      }`}
                    >
                      {release.statusLabel}
                    </div>
                  </div>

                  {/* 右侧版本变动正文 */}
                  <div className="min-w-0 md:col-span-8">
                    <h2 className="lw-heading text-[var(--lw-ink)]">
                      {isUpcoming ? '主线预览能力（待下个版本发布）' : `Lacewing ${release.version}`}
                    </h2>

                    <p className="lw-body mt-3 text-[var(--lw-ink-muted)]">{release.summary}</p>

                    <div className="mt-6 space-y-6">
                      {release.groups.map((group, gIdx) => (
                        <div key={gIdx}>
                          <h3 className="lw-subheading text-[var(--lw-ink)]">{group.label}</h3>
                          <ul className="mt-3 space-y-2.5">
                            {group.items.map((item, iIdx) => (
                              <li
                                key={iIdx}
                                className="lw-body flex items-start gap-2.5 text-[var(--lw-ink-muted)]"
                              >
                                <span
                                  className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--lw-border-strong)]"
                                  aria-hidden="true"
                                />
                                <span className="min-w-0 break-words [overflow-wrap:anywhere]">
                                  {item}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    {/* 单层无嵌套细线资产清单 */}
                    {release.assets.length > 0 && (
                      <div className="mt-7 rounded-xl bg-[var(--lw-surface-muted)] p-4 sm:p-5">
                        <div className="lw-sm mb-3 flex flex-wrap items-center justify-between gap-2">
                          <span className="font-semibold text-[var(--lw-ink)]">包含安装资产</span>
                          <a
                            href={release.releaseUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="lw-link lw-sm"
                          >
                            <span>GitHub Release 页面</span>
                            <PixelIcon name="external" size={14} />
                          </a>
                        </div>

                        <div>
                          {release.assets.map((asset) => {
                            const isCopied = copiedId === asset.id;
                            return (
                              <div
                                key={asset.id}
                                className="lw-hairline-t flex flex-col gap-2 py-3 first:border-t-0 first:pt-1 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                              >
                                <div className="min-w-0">
                                  <div className="lw-sm font-medium text-[var(--lw-ink)]">
                                    {asset.label}
                                  </div>
                                  <div className="lw-sm lw-tabular flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[var(--lw-ink-subtle)]">
                                    <span>{formatArchDisplay(asset.arch)}</span>
                                    <span>{asset.sizeText}</span>
                                  </div>
                                </div>

                                <div className="flex shrink-0 flex-wrap items-center gap-4">
                                  <button
                                    type="button"
                                    onClick={() => handleCopySha(asset.id, asset.sha256)}
                                    className="lw-link lw-sm"
                                  >
                                    <PixelIcon name={isCopied ? 'check' : 'copy'} size={14} />
                                    <span>{isCopied ? '已复制 SHA-256' : '复制 SHA-256'}</span>
                                  </button>
                                  <a
                                    href={buildDownloadUrl(asset.downloadPath)}
                                    download={asset.filename}
                                    className="lw-link lw-sm"
                                  >
                                    <PixelIcon name="download" size={14} />
                                    <span>下载</span>
                                  </a>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {scope === 'recent' && RELEASES.length > RECENT_RELEASE_COUNT && (
          <div className="lw-hairline-t mt-12 pt-8">
            <button
              type="button"
              onClick={() => setScope('all')}
              className="lw-link lw-sm lw-tabular"
            >
              <span>展开全部 {RELEASES.length} 个历史版本</span>
              <PixelIcon name="arrow-right" size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
