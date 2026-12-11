import type { ReactNode } from 'react';
import type { PixelIconName } from '../types/site';

/**
 * 28 枚精密线性几何图标（20×20 网格，1.6px 等宽工程线条）。
 * 保持 PixelIcon 导出名与 PixelIconName 联合类型兼容，避免破坏任何现有调用方。
 */
function renderIconGeometry(name: PixelIconName): ReactNode {
  switch (name) {
    case 'download':
      return (
        <>
          <path d="M10 3.25v9.5" />
          <path d="M6.25 9.25L10 13l3.75-3.75" />
          <path d="M3.75 15.75h12.5" />
        </>
      );
    case 'apple':
      return (
        <>
          <path d="M13.7 10.6c0-1.9 1.55-2.85 1.62-2.9-.88-1.3-2.26-1.47-2.75-1.5-1.17-.12-2.3.7-2.9.7-.6 0-1.52-.68-2.5-.66-1.28.02-2.47.75-3.13 1.9-1.35 2.33-.35 5.77.96 7.66.64.92 1.4 1.96 2.4 1.92.96-.04 1.33-.62 2.5-.62 1.16 0 1.5.62 2.52.6 1.04-.02 1.7-.94 2.33-1.87.74-1.08 1.04-2.12 1.06-2.17-.02-.01-2.11-.82-2.11-3.06z" />
          <path d="M11.6 4.7c.54-.66.9-1.57.8-2.45-.78.03-1.73.52-2.28 1.18-.49.56-.92 1.48-.8 2.35.87.07 1.74-.44 2.28-1.08z" />
        </>
      );
    case 'windows':
      return (
        <>
          <rect x="3" y="3.5" width="6" height="5.5" rx="0.75" />
          <rect x="11" y="3.5" width="6" height="5.5" rx="0.75" />
          <rect x="3" y="11" width="6" height="5.5" rx="0.75" />
          <rect x="11" y="11" width="6" height="5.5" rx="0.75" />
        </>
      );
    case 'shield':
      return (
        <>
          <path d="M10 2.75l6 2.5v4.5c0 3.7-2.55 6.45-6 7.5-3.45-1.05-6-3.8-6-7.5v-4.5l6-2.5z" />
          <path d="M7.5 10.2l1.75 1.75 3.5-3.65" />
        </>
      );
    case 'bolt':
      return <path d="M11.2 2.5L4.8 11h4.6l-0.6 6.5 6.4-8.5h-4.6l0.6-6.5z" />;
    case 'terminal':
      return (
        <>
          <rect x="2.75" y="3.75" width="14.5" height="12.5" rx="2" />
          <path d="M6.25 8l2.5 2-2.5 2" />
          <path d="M10.75 12h3" />
        </>
      );
    case 'eye':
      return (
        <>
          <path d="M2.5 10s2.8-5 7.5-5 7.5 5 7.5 5-2.8 5-7.5 5-7.5-5-7.5-5z" />
          <circle cx="10" cy="10" r="2.25" />
        </>
      );
    case 'pointer':
      return <path d="M4.5 3.5l11 5.2-4.8 1.6-1.8 4.9-4.4-11.7z" />;
    case 'phone':
      return (
        <>
          <rect x="5.5" y="2.5" width="9" height="15" rx="2" />
          <path d="M9 14.75h2" />
        </>
      );
    case 'desktop':
      return (
        <>
          <rect x="2.75" y="3.5" width="14.5" height="10" rx="1.75" />
          <path d="M7 16.5h6" />
          <path d="M10 13.5v3" />
        </>
      );
    case 'popup':
      return (
        <>
          <rect x="3" y="6" width="10.5" height="10.5" rx="1.75" />
          <path d="M7 6V4.5A1.5 1.5 0 0 1 8.5 3H15.5A1.5 1.5 0 0 1 17 4.5v7a1.5 1.5 0 0 1-1.5 1.5H13.5" />
        </>
      );
    case 'copy':
      return (
        <>
          <rect x="7" y="7" width="9.5" height="9.5" rx="1.75" />
          <path d="M13 7V4.75A1.75 1.75 0 0 0 11.25 3H4.75A1.75 1.75 0 0 0 3 4.75v6.5A1.75 1.75 0 0 0 4.75 13H7" />
        </>
      );
    case 'check':
      return <path d="M4.25 10.5l3.75 3.75 7.75-8.25" />;
    case 'book':
      return (
        <>
          <path d="M3.25 4.25h5A2.75 2.75 0 0 1 10 6.5v10a2.25 2.25 0 0 0-2-1.25H3.25v-11z" />
          <path d="M16.75 4.25h-5A2.75 2.75 0 0 0 10 6.5v10a2.25 2.25 0 0 1 2-1.25h4.75v-11z" />
        </>
      );
    case 'history':
      return (
        <>
          <path d="M3.5 10a6.5 6.5 0 1 0 1.9-4.6L3.5 7.25" />
          <path d="M3.5 3.75v3.5h3.5" />
          <path d="M10 6.75v3.5l2.5 1.5" />
        </>
      );
    case 'help':
      return (
        <>
          <circle cx="10" cy="10" r="7" />
          <path d="M7.9 7.8a2.25 2.25 0 0 1 4.25 1c0 1.4-2.15 1.75-2.15 3" />
          <circle cx="10" cy="14.2" r="0.6" fill="currentColor" stroke="none" />
        </>
      );
    case 'key':
      return (
        <>
          <circle cx="7.25" cy="9.25" r="3.5" />
          <path d="M10.1 11.4l6.4 4.85" />
          <path d="M13.5 14l1.5-1.75" />
        </>
      );
    case 'gear':
      return (
        <>
          <circle cx="10" cy="10" r="2.75" />
          <path d="M10 3v2M10 15v2M3 10h2M15 10h2M5.05 5.05l1.4 1.4M13.55 13.55l1.4 1.4M14.95 5.05l-1.4 1.4M6.45 13.55l-1.4 1.4" />
        </>
      );
    case 'external':
      return (
        <>
          <path d="M11.5 3.5h5v5" />
          <path d="M16.5 3.5L9.5 10.5" />
          <path d="M14.5 11.5v3.25A1.75 1.75 0 0 1 12.75 16.5h-7.5A1.75 1.75 0 0 1 3.5 14.75v-7.5A1.75 1.75 0 0 1 5.25 5.5H8.5" />
        </>
      );
    case 'close':
      return <path d="M5 5l10 10M15 5L5 15" />;
    case 'canvas':
      return (
        <>
          <rect x="2.75" y="3.5" width="14.5" height="13" rx="2" />
          <rect x="5.5" y="6.25" width="4" height="4" rx="0.75" />
          <path d="M11.75 6.75h2.75M11.75 10h2.75M5.5 13.25h9" />
        </>
      );
    case 'clock':
      return (
        <>
          <circle cx="10" cy="10" r="7" />
          <path d="M10 6.25v4l2.75 1.75" />
        </>
      );
    case 'brain':
      return (
        <>
          <path d="M10 4v12" />
          <path d="M10 5.25a2.75 2.75 0 0 0-5.25 1.1 2.75 2.75 0 0 0-.5 5.15 2.75 2.75 0 0 0 5.75 1.75" />
          <path d="M10 5.25a2.75 2.75 0 0 1 5.25 1.1 2.75 2.75 0 0 1 .5 5.15A2.75 2.75 0 0 1 10 13.25" />
        </>
      );
    case 'plugin':
      return (
        <>
          <path d="M7.5 3.5v3M12.5 3.5v3" />
          <path d="M5 6.5h10v3.25a5 5 0 0 1-10 0V6.5z" />
          <path d="M10 14.75v2" />
        </>
      );
    case 'diff':
      return (
        <>
          <rect x="3" y="3" width="14" height="14" rx="2" />
          <path d="M10 6.25v4M8 8.25h4M8 13.25h4" />
        </>
      );
    case 'file':
      return (
        <>
          <path d="M5.25 3h6.25L15 6.5V17H5.25V3z" />
          <path d="M11.5 3v3.5H15" />
          <path d="M7.75 10.25h4.5M7.75 13.25h3" />
        </>
      );
    case 'menu':
      return <path d="M3.5 6h13M3.5 10h13M3.5 14h13" />;
    case 'arrow-right':
      return (
        <>
          <path d="M4 10h12" />
          <path d="M11.5 5.5L16 10l-4.5 4.5" />
        </>
      );
  }
}

export function PixelIcon({
  name,
  size = 16,
  className = ''
}: {
  name: PixelIconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block shrink-0 ${className}`.trim()}
      aria-hidden="true"
    >
      {renderIconGeometry(name)}
    </svg>
  );
}
