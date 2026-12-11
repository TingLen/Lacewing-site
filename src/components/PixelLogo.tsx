export interface PixelLogoProps {
  /** 图标边长（像素），默认 26 */
  size?: number;
  /** 适配浅底画廊或深松青画幅 */
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Lacewing 精密展翅草蛉矢量徽标：
 * 以几何翅脉与对称透明双翼呼应桌面工作台的轻盈与精准。
 */
export function PixelLogo({
  size = 26,
  tone = 'light',
  className = ''
}: PixelLogoProps) {
  const isDark = tone === 'dark';
  const wingStroke = isDark ? '#42D9A2' : '#0B6B4F';
  const wingFill = isDark ? 'rgba(66, 217, 162, 0.16)' : 'rgba(11, 107, 79, 0.11)';
  const veinStroke = isDark ? '#7CE9BE' : '#08543E';
  const bodyFill = isDark ? '#F2F7F5' : '#0D1916';
  const coreFill = isDark ? '#42D9A2' : '#0B6B4F';

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${className}`.trim()}
      role="img"
      aria-label="Lacewing 标识"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        {/* 纤细触角 */}
        <path
          d="M15 9.2C13.6 6.1 11.7 4.7 9.8 4.2M17 9.2C18.4 6.1 20.3 4.7 22.2 4.2"
          stroke={veinStroke}
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* 前翅：透明几何廓形 */}
        <path
          d="M15.2 12.2C11 6.4 4.6 6.8 3.8 11C3.2 14.3 7.8 17 14.6 15.6Z"
          fill={wingFill}
          stroke={wingStroke}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M16.8 12.2C21 6.4 27.4 6.8 28.2 11C28.8 14.3 24.2 17 17.4 15.6Z"
          fill={wingFill}
          stroke={wingStroke}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* 前翅精密主脉与纵分脉 */}
        <path
          d="M6.4 10.9L13.8 13.7M9.6 9.5L11.5 14.2M25.6 10.9L18.2 13.7M22.4 9.5L20.5 14.2"
          stroke={veinStroke}
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.78"
        />

        {/* 后翅 */}
        <path
          d="M14.8 16.5C10.2 16.7 6.2 19.3 7.3 22.5C8.2 25.1 12.2 23.9 15.1 19.8Z"
          fill={wingFill}
          stroke={wingStroke}
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <path
          d="M17.2 16.5C21.8 16.7 25.8 19.3 24.7 22.5C23.8 25.1 19.8 23.9 16.9 19.8Z"
          fill={wingFill}
          stroke={wingStroke}
          strokeWidth="1.45"
          strokeLinejoin="round"
        />

        {/* 躯干中轴与核心节点 */}
        <rect x="14.75" y="9.2" width="2.5" height="17.4" rx="1.25" fill={bodyFill} />
        <rect x="15.4" y="13.4" width="1.2" height="7.4" rx="0.6" fill={coreFill} />
      </svg>
    </span>
  );
}
