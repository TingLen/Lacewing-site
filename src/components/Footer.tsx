import { siteConfig } from '../data/siteConfig';
import type { FooterProps } from '../types/site';
import { PixelLogo } from './PixelLogo';

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="lw-footer">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-12 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex cursor-pointer items-center gap-2.5 text-left transition-opacity duration-150 hover:opacity-85"
              aria-label="返回 Lacewing 首页"
            >
              <PixelLogo size={24} tone="dark" />
              <span className="lw-subheading font-bold tracking-[-0.02em] text-[var(--lw-dark-ink)]">
                {siteConfig.brandName}
              </span>
            </button>
            <p className="lw-sm mt-4 max-w-sm text-[var(--lw-dark-ink-muted)]">
              面向 LC-IDE 的桌面端 AI 开发与配置工作台。所有变更先落本地草稿并经预览核对，由人工确认后再安全写回。
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="lw-sm font-semibold text-[var(--lw-dark-ink)]">产品</h2>
            <ul className="lw-sm mt-4 space-y-2.5 text-[var(--lw-dark-ink-muted)]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'features')}
                  className="cursor-pointer transition-colors duration-150 hover:text-[var(--lw-dark-ink)]"
                >
                  核心功能
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/downloads')}
                  className="cursor-pointer transition-colors duration-150 hover:text-[var(--lw-dark-ink)]"
                >
                  桌面端下载
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'faq')}
                  className="cursor-pointer transition-colors duration-150 hover:text-[var(--lw-dark-ink)]"
                >
                  常见问题
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="lw-sm font-semibold text-[var(--lw-dark-ink)]">资源</h2>
            <ul className="lw-sm mt-4 space-y-2.5 text-[var(--lw-dark-ink-muted)]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/guide')}
                  className="cursor-pointer transition-colors duration-150 hover:text-[var(--lw-dark-ink)]"
                >
                  使用指南
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/changelog')}
                  className="cursor-pointer transition-colors duration-150 hover:text-[var(--lw-dark-ink)]"
                >
                  更新日志
                </button>
              </li>
              <li>
                <a
                  href={siteConfig.releaseRepoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors duration-150 hover:text-[var(--lw-dark-ink)]"
                >
                  GitHub Releases
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="lw-sm font-semibold text-[var(--lw-dark-ink)]">安全边界</h2>
            <p className="lw-sm mt-4 text-[var(--lw-dark-ink-muted)]">
              支持测试、UAT 与受保护生产环境隔离，平台凭据在本机加密保管，绝不进入模型对话。
            </p>
          </div>
        </div>

        <div className="lw-hairline-dark-t lw-sm mt-12 flex flex-col gap-3 pt-6 text-[var(--lw-dark-ink-subtle)] sm:flex-row sm:items-center sm:justify-between">
          <div>Lacewing Desktop Workbench · 面向 LC-IDE 应用研发与配置</div>
          <div className="lw-tabular">
            最新版本 {siteConfig.latestVersion} · {siteConfig.releaseDate}
          </div>
        </div>
      </div>
    </footer>
  );
}
