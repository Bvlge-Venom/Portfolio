import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
  X,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  MAILTO_URL,
  PROJECTS,
  TEL_URL,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';

const PROJECT_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'automation', label: 'Automation' },
  { id: 'web', label: 'Web Apps' },
  { id: 'ecommerce', label: 'E-Commerce' },
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const selectedIndex = selectedProjectId
    ? PROJECTS.findIndex((p) => p.id === selectedProjectId)
    : -1;
  const selectedProject: ProjectItem | null =
    selectedIndex >= 0 ? PROJECTS[selectedIndex] : null;

  useEffect(() => {
    if (!selectedProject) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProjectId(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedProjectId(PROJECTS[(selectedIndex + 1) % PROJECTS.length].id);
      } else if (event.key === 'ArrowLeft') {
        setSelectedProjectId(
          PROJECTS[(selectedIndex - 1 + PROJECTS.length) % PROJECTS.length].id
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, selectedIndex]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = MAILTO_URL;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section
        id="projects"
        className="relative z-20 -mt-10 w-full rounded-t-[40px] bg-[#191F17] px-5 pb-16 pt-20 text-[#E9E8D9] sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:rounded-t-[60px] md:px-10 md:pt-32"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col">
          {/* Heading */}
          <FadeIn y={32} duration={0.8}>
            <h2 className="hero-heading text-center text-[clamp(3rem,11vw,148px)] font-black uppercase leading-none tracking-tight">
              PROJECTS
            </h2>
          </FadeIn>

          <FadeIn delay={0.1} y={20}>
            <p className="mx-auto mt-6 max-w-xl text-center text-base font-light leading-relaxed text-[#C4C9B8] sm:text-lg">
              Selected websites, storefronts, and business automation systems crafted to simplify operations and turn attention into measurable growth.
            </p>
          </FadeIn>

          {/* Filter Tabs */}
          <FadeIn delay={0.15} y={16} className="mt-10 flex justify-center sm:mt-12">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#E9E8D9]/15 bg-[#242B20] p-1"
            >
              {PROJECT_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`cursor-pointer whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9B59A] sm:px-5 sm:text-sm ${
                      isActive
                        ? 'bg-[#E9E8D9] text-[#191F17]'
                        : 'text-[#C4C9B8] hover:text-[#F5F3E9]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </FadeIn>

          {/* Editorial Asymmetric Bento Grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 md:grid-cols-2 md:gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                const isWide = activeFilter === 'all' && project.featuredWide && idx === 0;
                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className={`group flex flex-col ${isWide ? 'md:col-span-2' : ''}`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className="flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[24px] border border-[#E9E8D9]/15 bg-[#242B20] text-left transition-colors duration-300 hover:border-[#A9B59A]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9B59A]"
                    >
                      <div
                        className={`relative w-full overflow-hidden bg-[#191F17] ${
                          isWide ? 'aspect-[16/9] md:aspect-[21/10]' : 'aspect-[4/3]'
                        }`}
                      >
                        <img
                          src={project.image}
                          alt={`${project.title} built for ${project.client}`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191F17]/50 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-35"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-8">
                        <div>
                          <div className="flex items-center gap-2 text-xs font-medium text-[#A9B59A]">
                            <span className="tabular-nums">{project.index}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{project.year}</span>
                          </div>

                          <div className="mt-2 flex items-start justify-between gap-4">
                            <h3 className="text-2xl font-bold tracking-tight text-[#F5F3E9] sm:text-3xl">
                              {project.title}
                            </h3>
                            <span
                              aria-hidden="true"
                              className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E9E8D9]/20 text-[#E9E8D9] transition-colors duration-200 group-hover:border-[#A9B59A] group-hover:bg-[#A9B59A] group-hover:text-[#191F17]"
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </span>
                          </div>

                          <p className="mt-3 max-w-2xl text-sm font-light leading-relaxed text-[#C4C9B8] sm:text-base">
                            {project.summary}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E9E8D9]/10 pt-5">
                          <span className="text-xs font-medium text-[#E9E8D9]/80">
                            {project.client}
                          </span>
                          <span className="tabular-nums text-xs font-medium text-[#A9B59A]">
                            {project.metrics[0].label}: {project.metrics[0].value}
                          </span>
                        </div>
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Contact & Minimal Footer Band */}
          <footer
            id="contact"
            className="mt-24 border-t border-[#E9E8D9]/15 pt-20 pb-8 sm:mt-32 sm:pt-24"
          >
            <FadeIn y={28} className="flex flex-col items-center text-center">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#A9B59A]">
                Start a Conversation
              </p>
              <h3 className="hero-heading mt-4 max-w-4xl text-[clamp(2.5rem,7.5vw,92px)] font-black uppercase leading-[0.98] tracking-tight">
                Let&apos;s Build Together
              </h3>
              <p className="mt-6 max-w-lg text-base font-light leading-relaxed text-[#C4C9B8]">
                Have a website in mind or a repetitive workflow ready to automate? Reach out directly and I&apos;ll reply with clear next steps.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <ContactButton
                  label="CONTACT ME"
                  subject="New Project Inquiry — Shreyans"
                  showArrow
                />
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E9E8D9]/25 px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#E9E8D9] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#E9E8D9]/60 hover:bg-[#242B20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9B59A] sm:py-3.5 sm:text-sm"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-[#A9B59A]" aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </FadeIn>

            <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-[#E9E8D9]/10 pt-8 text-xs text-[#C4C9B8] sm:flex-row">
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-start">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#A9B59A]" aria-hidden="true" />
                  <a
                    href={MAILTO_URL}
                    className="transition-colors duration-200 hover:text-[#F5F3E9]"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
                <span aria-hidden="true" className="hidden text-[#E9E8D9]/25 sm:inline">
                  ·
                </span>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#A9B59A]" aria-hidden="true" />
                  <a
                    href={TEL_URL}
                    className="tabular-nums transition-colors duration-200 hover:text-[#F5F3E9]"
                  >
                    {CONTACT_PHONE}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <span>&copy; {new Date().getFullYear()} Shreyans</span>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="cursor-pointer font-medium text-[#E9E8D9] transition-opacity duration-200 hover:opacity-70 focus-visible:outline-none focus-visible:underline"
                >
                  Back to top
                </button>
              </div>
            </div>
          </footer>
        </div>
      </section>

      {/* Fullscreen Case Study Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedProjectId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F140E]/85 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-y-auto rounded-[28px] border border-[#E9E8D9]/20 bg-[#242B20] text-[#E9E8D9] shadow-2xl"
            >
              {/* Close button */}
              <button
                type="button"
                aria-label="Close case study"
                onClick={() => setSelectedProjectId(null)}
                className="fixed right-7 top-7 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E9E8D9]/25 bg-[#191F17]/90 text-[#F5F3E9] transition-colors duration-200 hover:bg-[#E9E8D9] hover:text-[#191F17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9B59A] sm:absolute sm:right-5 sm:top-5"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#191F17]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-10">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#A9B59A]">
                  <span>{selectedProject.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedProject.year}</span>
                </div>

                <h3
                  id="case-study-title"
                  className="mt-2 text-3xl font-black uppercase tracking-tight text-[#F5F3E9] sm:text-4xl"
                >
                  {selectedProject.title}
                </h3>

                {/* Outcome Metrics Row */}
                <div className="mt-7 grid grid-cols-1 gap-4 border-y border-[#E9E8D9]/15 py-6 sm:grid-cols-3 sm:gap-6">
                  {selectedProject.metrics.map((metric) => (
                    <div key={metric.label}>
                      <span className="block text-xs text-[#C4C9B8]">{metric.label}</span>
                      <span className="mt-1 block tabular-nums text-2xl font-black text-[#F5F3E9]">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-semibold text-[#A9B59A]">The Challenge</h4>
                    <p className="mt-2 text-sm font-light leading-relaxed text-[#E9E8D9]/90 sm:text-base">
                      {selectedProject.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#A9B59A]">The Solution</h4>
                    <p className="mt-2 text-sm font-light leading-relaxed text-[#E9E8D9]/90 sm:text-base">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-7">
                  <h4 className="text-sm font-semibold text-[#A9B59A]">Tools &amp; Architecture</h4>
                  <p className="mt-2 text-sm font-medium text-[#C4C9B8]">
                    {selectedProject.stack.join(' · ')}
                  </p>
                </div>

                {/* Modal Footer Controls */}
                <div className="mt-9 flex flex-col items-stretch justify-between gap-4 border-t border-[#E9E8D9]/15 pt-7 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedProjectId(
                          PROJECTS[(selectedIndex - 1 + PROJECTS.length) % PROJECTS.length].id
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E9E8D9]/20 px-4 py-2.5 text-xs font-medium text-[#E9E8D9] transition-colors hover:bg-[#343D2C]"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedProjectId(
                          PROJECTS[(selectedIndex + 1) % PROJECTS.length].id
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E9E8D9]/20 px-4 py-2.5 text-xs font-medium text-[#E9E8D9] transition-colors hover:bg-[#343D2C]"
                    >
                      <span>Next</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <ContactButton
                    label="Build Something Similar"
                    subject={`Similar Project to ${selectedProject.title}`}
                    size="compact"
                    showArrow
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
