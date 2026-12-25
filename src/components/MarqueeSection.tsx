import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { LOCAL_PROJECT_FALLBACKS, MARQUEE_IMAGES } from '../data/portfolio';

const ROW_ONE = MARQUEE_IMAGES.slice(0, 11);
const ROW_TWO = MARQUEE_IMAGES.slice(11);

interface MarqueeTileProps {
  src: string;
  index: number;
  label: string;
}

function MarqueeTile({ src, index, label }: MarqueeTileProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [failedTwice, setFailedTwice] = useState(false);

  const handleError = () => {
    const fallback = LOCAL_PROJECT_FALLBACKS[index % LOCAL_PROJECT_FALLBACKS.length];
    if (imgSrc !== fallback) {
      setImgSrc(fallback);
    } else {
      setFailedTwice(true);
    }
  };

  if (failedTwice) {
    return (
      <div className="flex h-[170px] w-[260px] shrink-0 items-end rounded-2xl border border-[#E9E8D9]/15 bg-gradient-to-br from-[#343D2C] to-[#191F17] p-5 sm:h-[220px] sm:w-[340px] md:h-[270px] md:w-[420px]">
        <span className="text-sm font-medium uppercase tracking-wider text-[#C4C9B8]">
          {label}
        </span>
      </div>
    );
  }

  return (
    <div className="h-[170px] w-[260px] shrink-0 overflow-hidden rounded-2xl bg-[#191F17] sm:h-[220px] sm:w-[340px] md:h-[270px] md:w-[420px]">
      <img
        src={imgSrc}
        alt={label}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={handleError}
        className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
      />
    </div>
  );
}

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;

    const updateTransforms = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      if (rowOneRef.current) {
        rowOneRef.current.style.transform = `translate3d(${offset - 900}px, 0, 0)`;
      }
      if (rowTwoRef.current) {
        rowTwoRef.current.style.transform = `translate3d(${-offset + 120}px, 0, 0)`;
      }
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateTransforms);
    };

    updateTransforms();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [prefersReducedMotion]);

  const tripledRowOne = [...ROW_ONE, ...ROW_ONE, ...ROW_ONE];
  const tripledRowTwo = [...ROW_TWO, ...ROW_TWO, ...ROW_TWO];

  return (
    <section
      ref={sectionRef}
      aria-label="Selected creative work reel"
      className="w-full overflow-hidden bg-[#242B20] pb-10 pt-24 sm:pt-32 md:pt-40"
    >
      <div className="flex flex-col gap-3">
        <div
          ref={rowOneRef}
          style={{ willChange: 'transform' }}
          className="flex gap-3 whitespace-nowrap"
        >
          {tripledRowOne.map((src, idx) => (
            <MarqueeTile
              key={`r1-${idx}`}
              src={src}
              index={idx}
              label={`Showcase frame ${(idx % ROW_ONE.length) + 1}`}
            />
          ))}
        </div>

        <div
          ref={rowTwoRef}
          style={{ willChange: 'transform' }}
          className="flex gap-3 whitespace-nowrap"
        >
          {tripledRowTwo.map((src, idx) => (
            <MarqueeTile
              key={`r2-${idx}`}
              src={src}
              index={idx + ROW_ONE.length}
              label={`Automation & UI ${(idx % ROW_TWO.length) + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
