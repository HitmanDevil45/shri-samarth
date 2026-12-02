export const LogoMark = ({ className = "h-10 w-10" }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <rect width="48" height="48" rx="15" fill="#245C5A" />
    <path d="M13 37V22.5a11 11 0 0 1 22 0V37" fill="none" stroke="#F5D6C8" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M16.5 37c0-7 3.4-10.5 7.5-10.5S31.5 30 31.5 37z" fill="#70B7AE" />
    <circle cx="24" cy="21" r="4.2" fill="#FAF9F6" />
  </svg>
);

export const Logo = ({ light = false, onClick }) => (
  <a
    href="#home"
    onClick={onClick}
    data-testid="brand-logo-link"
    className="group flex items-center gap-3"
    aria-label="Shri Samarth Clinic home"
  >
    <LogoMark className="h-10 w-10 transition-transform duration-500 group-hover:rotate-[-6deg]" />
    <span className="leading-none">
      <span className={`block font-serif text-[1.3rem] ${light ? "text-brand-cream" : "text-brand-deep"}`}>
        Shri Samarth
      </span>
      <span className={`mt-1 block text-[10px] font-bold uppercase tracking-[0.28em] ${light ? "text-brand-peach" : "text-brand-ink/70"}`}>
        Clinic · Nanded
      </span>
    </span>
  </a>
);
