import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { NAV, CLINIC } from "../data/clinic";
import { scrollToId } from "../lib/scroll";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (window.__lenis) open ? window.__lenis.stop() : window.__lenis.start();
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollToId(id), open ? 250 : 0);
  };

  return (
    <header
      data-testid="navbar-header"
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ${
        scrolled ? "bg-brand-cream/85 py-3 shadow-[0_1px_0_rgba(36,92,90,0.1)] backdrop-blur-xl" : "bg-transparent py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
        <Logo onClick={go("home")} />
        <ul className="hidden items-center gap-1 xl:flex">
          {NAV.slice(1).map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onClick={go(n.id)}
                data-testid={`nav-link-${n.id}`}
                className="nav-link relative rounded-full px-3.5 py-2 text-sm font-semibold text-brand-ink/80 transition-colors hover:text-brand-deep"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={CLINIC.phoneTel}
            data-testid="nav-call-button"
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-brand-deep/15 text-brand-deep transition-colors hover:bg-brand-sage md:flex"
            aria-label={`Call ${CLINIC.phoneDisplay}`}
          >
            <Phone className="h-4 w-4" />
          </a>
          <span className="hidden sm:block">
            <a
              href="#contact"
              onClick={go("contact")}
              data-testid="nav-cta-book-appointment"
              className="btn-primary whitespace-nowrap"
            >
              Book Appointment <ArrowUpRight className="h-4 w-4" />
            </a>
          </span>
          <a
            href={CLINIC.phoneTel}
            data-testid="nav-call-button-mobile"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-deep/15 bg-white/70 text-brand-deep md:hidden"
            aria-label={`Call ${CLINIC.phoneDisplay}`}
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            data-testid="nav-mobile-menu-toggle"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative z-[60] flex h-11 w-11 items-center justify-center rounded-full bg-brand-deep text-brand-cream xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      <MobileMenu open={open} go={go} />
    </header>
  );
};

const MobileMenu = ({ open, go }) => (
  <AnimatePresence>
    {open && (
      <motion.div
        data-testid="nav-mobile-menu-drawer"
        className="fixed inset-0 z-[55] flex flex-col bg-brand-deep px-6 pb-10 pt-28 xl:hidden"
        initial={{ clipPath: "circle(0% at 92% 6%)" }}
        animate={{ clipPath: "circle(150% at 92% 6%)" }}
        exit={{ clipPath: "circle(0% at 92% 6%)" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <ul className="flex flex-col gap-1">
          {NAV.map((n, i) => (
            <motion.li
              key={n.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
            >
              <a
                href={`#${n.id}`}
                onClick={go(n.id)}
                data-testid={`mobile-nav-link-${n.id}`}
                className="flex items-baseline gap-4 py-2 font-serif text-4xl text-brand-cream"
              >
                <span className="font-sans text-xs text-brand-peach">0{i + 1}</span>
                {n.label}
              </a>
            </motion.li>
          ))}
        </ul>
        <div className="mt-auto flex flex-col gap-3">
          <a href="#contact" onClick={go("contact")} data-testid="mobile-nav-book" className="btn-peach justify-center">
            Book Appointment
          </a>
          <a href={CLINIC.phoneTel} data-testid="mobile-nav-call" className="text-center text-sm font-semibold text-brand-cream/90">
            Call {CLINIC.phoneDisplay}
          </a>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);
