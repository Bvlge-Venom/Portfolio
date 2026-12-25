import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { MAILTO_URL, SERVICES, type ServiceCategory } from '../data/portfolio';
import { FadeIn } from './FadeIn';

const SERVICE_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'web', label: 'Web Development' },
  { id: 'automation', label: 'Automation' },
];

const WORK_STEPS = [
  {
    number: '01',
    title: 'Discovery & Scope',
    description:
      'We clarify your goals, map bottlenecks, and lock in a practical timeline and fixed quote before a line of code is written.',
  },
  {
    number: '02',
    title: 'Design & Build',
    description:
      'Iterative design and engineering with weekly preview links so you can test the real experience as it comes together.',
  },
  {
    number: '03',
    title: 'Launch & Automation',
    description:
      'Smooth deployment, thorough QA, connected workflows, and clear handoff documentation so your team owns everything confidently.',
  },
];

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [expandedId, setExpandedId] = useState<string>('business-automation');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="services"
      className="relative z-10 w-full rounded-t-[40px] bg-[#F5F3E9] px-5 py-20 text-[#242B20] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col">
        {/* Heading */}
        <FadeIn y={32} duration={0.8}>
          <h2 className="text-center text-[clamp(3rem,11vw,148px)] font-black uppercase leading-none tracking-tight text-[#242B20]">
            SERVICES
          </h2>
        </FadeIn>

        <FadeIn delay={0.1} y={20}>
          <p className="mx-auto mt-6 max-w-xl text-center text-base font-normal leading-relaxed text-[#343D2C]/80 sm:text-lg">
            Transparent scopes engineered for modern brands and growing teams—combining expressive web development with practical business automation.
          </p>
        </FadeIn>

        {/* Interactive Category Tabs */}
        <FadeIn delay={0.15} y={16} className="mt-10 flex justify-center sm:mt-12">
          <div
            role="tablist"
            aria-label="Filter services by discipline"
            className="inline-flex items-center gap-1 rounded-full bg-[#242B20]/[0.07] p-1"
          >
            {SERVICE_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(tab.id);
                    const nextList =
                      tab.id === 'all'
                        ? SERVICES
                        : SERVICES.filter((s) => s.category === tab.id);
                    if (nextList.length > 0 && !nextList.some((s) => s.id === expandedId)) {
                      setExpandedId(nextList[0].id);
                    }
                  }}
                  className={`cursor-pointer whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#242B20] sm:px-5 sm:text-sm ${
                    isActive
                      ? 'bg-[#242B20] text-[#F5F3E9]'
                      : 'text-[#242B20]/70 hover:text-[#242B20]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* Editorial Hairline Services & Pricing List */}
        <div className="mt-12 border-t border-[#242B20]/15 sm:mt-16">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              const isOpen = expandedId === service.id;
              const mailHref = `${MAILTO_URL}?subject=${encodeURIComponent(
                `Inquiry: ${service.title}`
              )}`;

              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-[#242B20]/15"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleExpand(service.id)}
                    className="group flex w-full cursor-pointer flex-col gap-4 py-7 text-left transition-colors duration-200 hover:bg-[#242B20]/[0.025] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#242B20] sm:px-3 sm:py-9 md:flex-row md:items-center md:justify-between md:gap-8"
                  >
                    <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-8">
                      <span className="tabular-nums text-sm font-medium text-[#343D2C]/55">
                        {service.index}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#343D2C]/65">
                          <span>{service.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{service.timeline}</span>
                          {service.featured && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#242B20] font-semibold">Most Requested</span>
                            </>
                          )}
                        </div>
                        <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#242B20] transition-transform duration-200 group-hover:translate-x-1 sm:text-3xl md:text-4xl">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center justify-end self-end md:self-auto">
                      <ChevronDown
                        className={`h-6 w-6 shrink-0 text-[#242B20]/70 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-8 pb-9 sm:px-3 md:grid-cols-12 md:gap-10 md:pl-14">
                          <div className="md:col-span-6">
                            <p className="max-w-lg text-base font-normal leading-relaxed text-[#343D2C]/85">
                              {service.summary}
                            </p>
                            <div className="mt-6">
                              <a
                                href={mailHref}
                                className="inline-flex items-center gap-2 rounded-full bg-[#242B20] px-7 py-3 text-sm font-medium uppercase tracking-wider text-[#F5F3E9] whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.02] hover:bg-[#343D2C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#242B20] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3E9]"
                              >
                                <span>Book This Service</span>
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                              </a>
                            </div>
                          </div>

                          <div className="md:col-span-6">
                            <p className="text-xs font-semibold text-[#343D2C]/60">
                              What&apos;s Included
                            </p>
                            <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                              {service.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 text-sm font-medium text-[#242B20]"
                                >
                                  <Check
                                    className="mt-0.5 h-4 w-4 shrink-0 text-[#5C6B50]"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Simple 3-Step Working Process */}
        <FadeIn delay={0.12} y={24} className="mt-16 pt-4 sm:mt-20">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {WORK_STEPS.map((step) => (
              <div key={step.number} className="flex flex-col border-t border-[#242B20]/15 pt-6">
                <span className="tabular-nums text-xs font-semibold text-[#5C6B50]">
                  {step.number}
                </span>
                <h3 className="mt-2 text-lg font-bold tracking-tight text-[#242B20]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm font-normal leading-relaxed text-[#343D2C]/80">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
