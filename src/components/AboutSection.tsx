import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ABOUT_DECOR_ASSETS } from '../data/portfolio';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';

const ABOUT_COPY =
  "With a passion for building modern websites and intelligent digital solutions, I focus on web development, business automation, and creating seamless digital experiences. I enjoy helping businesses simplify their workflows, improve their online presence, and turn ideas into practical solutions. My goal is to combine creativity with technology to build websites and systems that make a real difference. Let's build something incredible together!";

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {char}
    </motion.span>
  );
}

interface CornerDecorProps {
  src: string;
  alt: string;
  className: string;
  delay: number;
  x: number;
  fallbackVariant: 'moon' | 'lego' | 'orb' | 'blocks';
}

function FallbackSculpt({ variant }: { variant: CornerDecorProps['fallbackVariant'] }) {
  if (variant === 'moon') {
    return (
      <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-2xl" aria-hidden="true">
        <defs>
          <radialGradient id="moonGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#F5F3E9" />
            <stop offset="55%" stopColor="#A9B59A" />
            <stop offset="100%" stopColor="#343D2C" />
          </radialGradient>
        </defs>
        <path
          d="M78 18a44 44 0 1 0 24 72 36 36 0 1 1-24-72Z"
          fill="url(#moonGrad)"
        />
      </svg>
    );
  }
  if (variant === 'lego') {
    return (
      <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-2xl" aria-hidden="true">
        <defs>
          <linearGradient id="brickGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A9B59A" />
            <stop offset="100%" stopColor="#343D2C" />
          </linearGradient>
        </defs>
        <rect x="20" y="42" width="80" height="48" rx="10" fill="url(#brickGrad)" />
        <ellipse cx="42" cy="40" rx="12" ry="7" fill="#E9E8D9" fillOpacity="0.85" />
        <ellipse cx="78" cy="40" rx="12" ry="7" fill="#E9E8D9" fillOpacity="0.85" />
      </svg>
    );
  }
  if (variant === 'orb') {
    return (
      <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-2xl" aria-hidden="true">
        <defs>
          <radialGradient id="orbGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#F5F3E9" />
            <stop offset="50%" stopColor="#89977B" />
            <stop offset="100%" stopColor="#191F17" />
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="40" fill="url(#orbGrad)" />
        <ellipse
          cx="60"
          cy="60"
          rx="52"
          ry="16"
          transform="rotate(-24 60 60)"
          fill="none"
          stroke="#E9E8D9"
          strokeOpacity="0.45"
          strokeWidth="3"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-2xl" aria-hidden="true">
      <defs>
        <linearGradient id="grpGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5F3E9" />
          <stop offset="60%" stopColor="#A9B59A" />
          <stop offset="100%" stopColor="#343D2C" />
        </linearGradient>
      </defs>
      <polygon points="60,18 98,38 98,82 60,102 22,82 22,38" fill="url(#grpGrad)" />
      <polyline points="22,38 60,58 98,38" fill="none" stroke="#191F17" strokeOpacity="0.22" strokeWidth="2.5" />
      <line x1="60" y1="58" x2="60" y2="102" stroke="#191F17" strokeOpacity="0.22" strokeWidth="2.5" />
    </svg>
  );
}

function CornerDecor({ src, alt, className, delay, x, fallbackVariant }: CornerDecorProps) {
  const [failed, setFailed] = useState(false);

  return (
    <FadeIn delay={delay} x={x} duration={0.9} className={className}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full select-none object-contain drop-shadow-[0_24px_40px_rgba(12,16,11,0.55)]"
        />
      ) : (
        <FallbackSculpt variant={fallbackVariant} />
      )}
    </FadeIn>
  );
}

export function AboutSection() {
  const paragraphRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const chars = ABOUT_COPY.split('');

  return (
    <section
      id="about"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#242B20] px-5 py-20 sm:px-8 md:px-10"
    >
      {/* Four-corner decorative 3D objects */}
      <CornerDecor
        src={ABOUT_DECOR_ASSETS.moon}
        alt=""
        delay={0.1}
        x={-80}
        fallbackVariant="moon"
        className="pointer-events-none absolute left-3 top-10 z-0 h-20 w-20 opacity-85 sm:left-8 sm:top-14 sm:h-28 sm:w-28 md:left-14 md:h-36 md:w-36 lg:h-44 lg:w-44"
      />
      <CornerDecor
        src={ABOUT_DECOR_ASSETS.lego}
        alt=""
        delay={0.15}
        x={80}
        fallbackVariant="lego"
        className="pointer-events-none absolute right-3 top-12 z-0 h-20 w-20 opacity-85 sm:right-8 sm:top-16 sm:h-28 sm:w-28 md:right-14 md:h-36 md:w-36 lg:h-44 lg:w-44"
      />
      <CornerDecor
        src={ABOUT_DECOR_ASSETS.bottomLeft}
        alt=""
        delay={0.25}
        x={-80}
        fallbackVariant="orb"
        className="pointer-events-none absolute bottom-10 left-3 z-0 h-24 w-24 opacity-85 sm:bottom-14 sm:left-8 sm:h-32 sm:w-32 md:left-14 md:h-40 md:w-40 lg:h-48 lg:w-48"
      />
      <CornerDecor
        src={ABOUT_DECOR_ASSETS.bottomRight}
        alt=""
        delay={0.3}
        x={80}
        fallbackVariant="blocks"
        className="pointer-events-none absolute bottom-10 right-3 z-0 h-24 w-24 opacity-85 sm:bottom-14 sm:right-8 sm:h-32 sm:w-32 md:right-14 md:h-40 md:w-40 lg:h-48 lg:w-48"
      />

      {/* Centered Editorial Copy Stack */}
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
        <FadeIn delay={0} y={40} duration={0.85}>
          <h2 className="hero-heading text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">
            ABOUT ME
          </h2>
        </FadeIn>

        <div
          ref={paragraphRef}
          className="relative mt-10 w-full max-w-[560px] sm:mt-14 md:mt-16"
        >
          {prefersReducedMotion ? (
            <p className="text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-[#E9E8D9]">
              {ABOUT_COPY}
            </p>
          ) : (
            <>
              {/* Invisible placeholder reserves exact layout height */}
              <p
                aria-hidden="true"
                className="invisible select-none text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed"
              >
                {ABOUT_COPY}
              </p>

              {/* Character-by-character scroll-driven opacity layer */}
              <p className="absolute inset-0 text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-[#E9E8D9]">
                {chars.map((char, index) => {
                  const start = index / chars.length;
                  const end = Math.min(1, start + 1 / Math.max(chars.length * 0.25, 1));
                  return (
                    <AnimatedChar
                      key={`${char}-${index}`}
                      char={char}
                      progress={scrollYProgress}
                      range={[start * 0.9, Math.min(1, start * 0.9 + (end - start) * 0.8 + 0.08)]}
                    />
                  );
                })}
              </p>
            </>
          )}
        </div>

        <FadeIn delay={0.15} y={24} className="mt-16 sm:mt-20 md:mt-24">
          <ContactButton label="CONTACT ME" subject="Let's Work Together — Shreyans" />
        </FadeIn>
      </div>
    </section>
  );
}
