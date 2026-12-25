import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { User } from 'lucide-react';
import { HERO_PORTRAIT_SRC } from '../data/portfolio';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';

const NAV_LINKS = [
  { label: 'About', target: 'about' },
  { label: 'Price', target: 'services' },
  { label: 'Projects', target: 'projects' },
  { label: 'Contact', target: 'contact' },
];

export function HeroSection() {
  const [portraitError, setPortraitError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#242B20]"
    >
      {/* Subtle organic atmospheric radial glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 h-[72vh] w-[min(92vw,780px)] -translate-x-1/2 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(169, 181, 154, 0.24) 0%, rgba(52, 61, 44, 0.12) 48%, rgba(36, 43, 32, 0) 75%)',
        }}
      />

      {/* Top Navigation & Massive Hero Title */}
      <div className="relative z-20 flex w-full flex-col">
        <FadeIn immediate delay={0} y={-20} duration={0.65}>
          <nav
            aria-label="Primary navigation"
            className="flex w-full items-center justify-between px-6 pt-6 md:px-10 md:pt-8"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => handleScrollTo(link.target)}
                className="cursor-pointer whitespace-nowrap shrink-0 text-sm font-medium uppercase tracking-wider text-[#E9E8D9] transition-opacity duration-200 hover:opacity-70 focus-visible:outline-none focus-visible:underline md:text-lg lg:text-[1.4rem]"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </FadeIn>

        <div className="mt-6 w-full overflow-hidden px-3 sm:mt-4 sm:px-5 md:-mt-1 md:px-6">
          <FadeIn immediate delay={0.15} y={40} duration={0.85}>
            <h1 className="hero-heading w-full select-none whitespace-nowrap text-center text-[11.2vw] font-black uppercase leading-[0.95] tracking-[-0.04em] sm:text-[11.3vw] md:text-[11.2vw] lg:text-[11vw]">
              Hi, I&apos;m Shreyans
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Centered 3D Character Portrait */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-[42%] sm:w-[360px] md:top-auto md:bottom-0 md:w-[440px] md:translate-y-0 lg:w-[500px]">
        <FadeIn immediate delay={0.6} y={30} duration={0.9}>
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -6, 0] }
            }
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative flex aspect-[3/4] w-full items-end justify-center"
          >
            {!portraitError ? (
              <>
                <img
                  src={HERO_PORTRAIT_SRC}
                  alt="3D animated character portrait of Shreyans wearing a sage cotton overshirt"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="hero-portrait-mask h-full w-full select-none object-cover object-top"
                />
                {/* Soft bottom vignette so the portrait dissolves seamlessly into the olive ground */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#242B20] via-[#242B20]/70 to-transparent"
                />
              </>
            ) : (
              <div className="flex h-[82%] w-[82%] flex-col items-center justify-center rounded-full border border-[#E9E8D9]/20 bg-[#343D2C]/80 text-[#E9E8D9] shadow-2xl">
                <User className="h-20 w-20 text-[#A9B59A]" aria-hidden="true" />
                <span className="mt-4 text-sm font-medium uppercase tracking-widest text-[#C4C9B8]">
                  Shreyans
                </span>
              </div>
            )}
          </motion.div>
        </FadeIn>
      </div>

      {/* Bottom Corners: Hero Description & Contact Button */}
      <div className="relative z-20 flex w-full flex-col items-start justify-between gap-6 px-6 pb-8 pt-10 sm:flex-row sm:items-end md:px-10 md:pb-12">
        <FadeIn immediate delay={0.35} y={20} duration={0.75}>
          <p className="max-w-[260px] text-[clamp(0.75rem,1.2vw,0.98rem)] font-light uppercase leading-snug tracking-wide text-[#E9E8D9]">
            A web developer and business automation expert, building digital experiences and smarter systems that make businesses grow.
          </p>
        </FadeIn>

        <FadeIn immediate delay={0.5} y={20} duration={0.75} className="self-end sm:self-auto">
          <ContactButton label="CONTACT ME" subject="Project Inquiry for Shreyans" />
        </FadeIn>
      </div>
    </section>
  );
}
