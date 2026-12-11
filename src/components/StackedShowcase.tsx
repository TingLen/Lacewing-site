import { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

export interface ShowcaseSlide {
  src: string;
  alt: string;
  label: string;
  tone?: 'light' | 'dark';
  fit?: 'cover' | 'contain';
}

export interface StackedShowcaseProps {
  slides: ShowcaseSlide[];
  surface?: 'light' | 'dark';
  captionAlign?: 'left' | 'center';
  controlsPosition?: 'top' | 'bottom';
  aspectClassName?: string;
  eagerFirst?: boolean;
  ariaLabel?: string;
}

export function StackedShowcase({
  slides,
  surface = 'light',
  captionAlign = 'left',
  controlsPosition = 'top',
  aspectClassName = 'aspect-[16/10]',
  eagerFirst = false,
  ariaLabel = '切换工作台截图视图'
}: StackedShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const instanceId = useId();

  if (slides.length === 0) {
    return null;
  }

  const safeIndex = activeIndex < slides.length ? activeIndex : 0;
  const activeSlide = slides[safeIndex];
  const isDarkSurface = surface === 'dark';
  const frameClass = isDarkSurface ? 'lw-shot-frame-on-dark' : 'lw-shot-frame';
  const segmentedClass = isDarkSurface ? 'lw-segmented-dark' : 'lw-segmented';
  const alignClass = captionAlign === 'center' ? 'justify-center' : 'justify-start';
  const canvasToneClass = activeSlide.tone === 'dark' ? 'bg-[#141517]' : 'bg-white';
  const imageFitClass =
    activeSlide.fit === 'contain' ? 'object-contain object-center' : 'object-cover object-top';
  const panelId = `${instanceId}-panel`;
  const activeTabId = `${instanceId}-tab-${safeIndex}`;

  const selectIndex = (nextIndex: number, moveFocus = false) => {
    setActiveIndex(nextIndex);
    if (moveFocus) {
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = slides.length;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectIndex((index + 1) % count, true);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectIndex((index - 1 + count) % count, true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectIndex(0, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectIndex(count - 1, true);
    }
  };

  const mobileGridClass =
    slides.length === 2 || slides.length === 4
      ? 'grid w-full grid-cols-2 sm:inline-flex sm:w-auto'
      : 'grid w-full grid-cols-1 sm:inline-flex sm:w-auto';

  const controls =
    slides.length > 1 ? (
      <div className={`flex ${alignClass}`}>
        <div
          className={`${segmentedClass} ${mobileGridClass}`}
          role="tablist"
          aria-label={ariaLabel}
        >
          {slides.map((slide, index) => {
            const selected = index === safeIndex;
            return (
              <button
                key={slide.src}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={`${instanceId}-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectIndex(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className="lw-segmented-item w-full px-2.5 sm:w-auto sm:px-4"
              >
                {slide.label}
              </button>
            );
          })}
        </div>
      </div>
    ) : null;

  return (
    <div className="flex flex-col gap-4">
      {controlsPosition === 'top' && controls}

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={slides.length > 1 ? activeTabId : undefined}
        className={frameClass}
      >
        <div className={`${aspectClassName} w-full overflow-hidden ${canvasToneClass}`}>
          <img
            key={activeSlide.src}
            src={activeSlide.src}
            alt={activeSlide.alt}
            loading={eagerFirst && safeIndex === 0 ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={eagerFirst && safeIndex === 0 ? 'high' : undefined}
            className={`lw-stage-fade block h-full w-full ${imageFitClass}`}
          />
        </div>
      </div>

      {controlsPosition === 'bottom' && controls}
    </div>
  );
}
