import { ArrowUpRight } from 'lucide-react';
import { MAILTO_URL } from '../data/portfolio';

interface ContactButtonProps {
  label?: string;
  subject?: string;
  className?: string;
  size?: 'default' | 'compact';
  showArrow?: boolean;
}

export function ContactButton({
  label = 'CONTACT ME',
  subject,
  className = '',
  size = 'default',
  showArrow = false,
}: ContactButtonProps) {
  const href = subject
    ? `${MAILTO_URL}?subject=${encodeURIComponent(subject)}`
    : MAILTO_URL;

  const sizeClasses =
    size === 'compact'
      ? 'px-6 py-2.5 text-xs sm:text-sm'
      : 'px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base';

  return (
    <a
      href={href}
      className={`contact-btn-gradient inline-flex items-center justify-center gap-2 rounded-full border border-[#E9E8D9]/45 font-medium uppercase tracking-widest text-[#F5F3E9] whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03] hover:border-[#F5F3E9]/80 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9B59A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#242B20] ${sizeClasses} ${className}`}
    >
      <span>{label}</span>
      {showArrow && <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </a>
  );
}
