import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { PixelIcon } from '../components/PixelIcons';
import { RELEASES } from '../data/releases';
import {
  buildDownloadUrl,
  copyTextToClipboard,
  detectPlatform,
  siteConfig
} from '../data/siteConfig';
import type { PageRoute, PlatformKey } from '../types/site';

interface DownloadsPageProps {
  onNavigate: (route: PageRoute, anchor?: string) => void;
}

function formatArchDisplay(arch: string): string {
  return arch.replace(/\s*·\s*/g, ' / ');
}

function formatNoteDisplay(note: string): string {
  return note.replace(/\s*·\s*/g, '，');
}

export function DownloadsPage({ onNavigate }: DownloadsPageProps) {
  const recommendedPlatform = detectPlatform();
  const latestRelease = RELEASES.find((r) => r.status === 'latest') ?? RELEASES[0];

  // 固定排列 Windows x64 与 macOS Apple Silicon，默认高亮当前设备对应平台
  const sortedAssets = [...(latestRelease?.assets ?? [])].sort((a, b) => {
    if (a.platform === 'win-x64' && b.platform !== 'win-x64') return -1;
    if (b.platform === 'win-x64' && a.platform !== 'win-x64') return 1;
    return 0;
  });

  const [selectedPlatform, setSelectedPlatform] = useState<PlatformKey>(() => {
    const hasDetected = sortedAssets.some((item) => item.platform === recommendedPlatform);
    return hasDetected ? recommendedPlatform : sortedAssets[0]?.platform ?? 'win-x64';
  });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const activeAsset =
    sortedAssets.find((item) => item.platform === selectedPlatform) ?? sortedAssets[0];

  const handleCopySha = async (key: string, sha: string) => {
    const ok = await copyTextToClipboard(sha);
    if (!ok) return;
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    setCopiedKey(key);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedKey(null);
      copyTimerRef.current = null;
    }, 2000);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (sortedAssets.length <= 1) return;
    const currentIndex = sortedAssets.findIndex((item) => item.platform === selectedPlatform);
    if (currentIndex < 0) return;

    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % sortedAssets.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + sortedAssets.length) % sortedAssets.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = sortedAssets.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetPlatform = sortedAssets[nextIndex].platform;
      setSelectedPlatform(targetPlatform);
      const nextButton = document.getElementById(`download-tab-${targetPlatform}`);
      nextButton?.focus();
    }
  };

  return (
    <div className="pt-24 pb-16 sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <header>
          <h1 className="lw-page-title text-balance text-[var(--lw-ink)]">
            下载 Lacewing 桌面客户端
          </h1>
          <p className="lw-body lw-tabular mt-4 max-w-[65ch] text-[var(--lw-ink-muted)]">
            最新正式版 {latestRelease.tag}（{latestRelease.date} 发布）。首次安装放行后，后续版本可直接在软件「设置 → 软件更新」一键校验升级。
          </p>
        </header>

        {/* 主下载控制台：连接式平台切换 + 单层无嵌套下载面板 */}
        {activeAsset && (
          <section className="mt-10" aria-label="选择操作系统并下载客户端">
            <div
              className="lw-segmented grid w-full grid-cols-1 sm:inline-flex sm:w-auto"
              role="tablist"
              aria-label="选择桌面端平台"
              onKeyDown={handleTabKeyDown}
            >
              {sortedAssets.map((asset) => {
                const isSelected = asset.platform === activeAsset.platform;
                const isRecommended = asset.platform === recommendedPlatform;
                const isWin = asset.platform === 'win-x64';
                return (
                  <button
                    key={asset.id}
                    id={`download-tab-${asset.platform}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`download-panel-${asset.platform}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelectedPlatform(asset.platform)}
                    className="lw-segmented-item w-full justify-center sm:w-auto"
                  >
                    <PixelIcon name={isWin ? 'windows' : 'apple'} size={16} />
                    <span>
                      {asset.label}
                      {isRecommended ? '（当前设备）' : ''}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              key={activeAsset.id}
              id={`download-panel-${activeAsset.platform}`}
              role="tabpanel"
              aria-labelledby={`download-tab-${activeAsset.platform}`}
              className="lw-panel lw-stage-fade mt-5 p-6 sm:p-8"
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <PixelIcon
                    name={activeAsset.platform === 'win-x64' ? 'windows' : 'apple'}
                    size={24}
                    className="mt-1 text-[var(--lw-accent)]"
                  />
                  <div>
                    <h2 className="lw-heading text-[var(--lw-ink)]">{activeAsset.label}</h2>
                    <div className="lw-sm lw-tabular mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[var(--lw-ink-subtle)]">
                      <span>{formatArchDisplay(activeAsset.arch)}</span>
                      <span>体积 {activeAsset.sizeText}</span>
                      <span>版本 {latestRelease.tag}</span>
                    </div>
                  </div>
                </div>

                <a
                  href={buildDownloadUrl(activeAsset.downloadPath)}
                  download={activeAsset.filename}
                  className="lw-btn lw-btn-primary w-full shrink-0 sm:w-auto sm:self-center"
                >
                  <PixelIcon name="download" size={18} />
                  <span>立即下载 {activeAsset.label}</span>
                </a>
              </div>

              {activeAsset.note && (
                <p className="lw-body lw-tabular mt-5 max-w-[65ch] text-[var(--lw-ink-muted)]">
                  {formatNoteDisplay(activeAsset.note)}
                </p>
              )}

              <div className="lw-hairline-t mt-6 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="lw-sm font-medium text-[var(--lw-ink)]">
                    SHA-256 完整校验摘要
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopySha(`panel-${activeAsset.id}`, activeAsset.sha256)}
                    className="lw-link lw-sm"
                  >
                    <PixelIcon
                      name={copiedKey === `panel-${activeAsset.id}` ? 'check' : 'copy'}
                      size={15}
                    />
                    <span>
                      {copiedKey === `panel-${activeAsset.id}` ? '已复制校验码' : '复制校验码'}
                    </span>
                  </button>
                </div>
                <code className="lw-mono lw-sm mt-2 block break-all text-[var(--lw-ink-muted)]">
                  {activeAsset.sha256}
                </code>
              </div>
            </div>
          </section>
        )}

        {/* 当前版本全部安装包细线速查清单 */}
        <section className="mt-14" aria-labelledby="all-packages-heading">
          <h2 id="all-packages-heading" className="lw-heading text-[var(--lw-ink)]">
            当前版本全部安装包
          </h2>
          <ul className="lw-hairline-t mt-6">
            {sortedAssets.map((asset) => {
              const isWin = asset.platform === 'win-x64';
              const isRecommended = asset.platform === recommendedPlatform;
              const listCopyKey = `list-${asset.id}`;
              const isCopied = copiedKey === listCopyKey;

              return (
                <li
                  key={asset.id}
                  className="lw-hairline-b flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <PixelIcon
                        name={isWin ? 'windows' : 'apple'}
                        size={18}
                        className="text-[var(--lw-ink-muted)]"
                      />
                      <h3 className="lw-subheading text-[var(--lw-ink)]">
                        {asset.label}
                        {isRecommended ? '（当前设备）' : ''}
                      </h3>
                    </div>
                    <div className="lw-sm lw-tabular mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[var(--lw-ink-subtle)]">
                      <span>{formatArchDisplay(asset.arch)}</span>
                      <span>{asset.sizeText}</span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => handleCopySha(listCopyKey, asset.sha256)}
                      className="lw-link lw-sm"
                    >
                      <PixelIcon name={isCopied ? 'check' : 'copy'} size={15} />
                      <span>{isCopied ? '已复制 SHA-256' : '复制 SHA-256'}</span>
                    </button>
                    <a
                      href={buildDownloadUrl(asset.downloadPath)}
                      download={asset.filename}
                      className="lw-link lw-sm"
                    >
                      <PixelIcon name="download" size={15} />
                      <span>直接下载</span>
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 底部双栏细线指引 */}
        <section
          className="lw-hairline-t mt-14 grid grid-cols-1 gap-10 pt-10 md:grid-cols-2"
          aria-label="安装与发布源说明"
        >
          <div>
            <h3 className="lw-subheading text-[var(--lw-ink)]">首次打开系统提示放行</h3>
            <p className="lw-body mt-3 text-[var(--lw-ink-muted)]">
              团队内部发行暂未采购商业代码签名证书。Windows 运行时若弹出 SmartScreen 安全提示，点击「更多信息 → 仍要运行」即可继续；macOS 请先将应用图标拖入「应用程序」再启动，如提示未验证开发者，前往「系统设置 → 隐私与安全性」点击「仍要打开」。
            </p>
            <div className="mt-4">
              <button
                type="button"
                onClick={() => onNavigate('/guide', 'install')}
                className="lw-link lw-sm"
              >
                <span>查看安装与放行步骤</span>
                <PixelIcon name="arrow-right" size={15} />
              </button>
            </div>
          </div>

          <div>
            <h3 className="lw-subheading text-[var(--lw-ink)]">历史版本与发布源</h3>
            <p className="lw-body mt-3 text-[var(--lw-ink-muted)]">
              目前官方发行覆盖 Windows (x64) 与 macOS (Apple Silicon / arm64)，暂不提供 Intel Mac 安装包。如需比对各历史版本变动或查阅离线许可证激活方法，可浏览更新日志或前往 GitHub Releases 归档。
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('/changelog')}
                className="lw-link lw-sm"
              >
                <span>浏览更新日志</span>
                <PixelIcon name="arrow-right" size={15} />
              </button>
              <a
                href={siteConfig.releaseRepoUrl}
                target="_blank"
                rel="noreferrer"
                className="lw-link lw-sm"
              >
                <span>打开 GitHub Releases</span>
                <PixelIcon name="external" size={15} />
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
