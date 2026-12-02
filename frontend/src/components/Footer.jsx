import { Logo } from "./Logo";
import { CLINIC, NAV, PEDIATRIC_SERVICES, GYNEC_SERVICES, waLink } from "../data/clinic";
import { scrollToId } from "../lib/scroll";

const go = (id) => (e) => { e.preventDefault(); scrollToId(id); };

const Col = ({ title, children }) => (
  <div>
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-peach">{title}</p>
    <ul className="mt-5 space-y-2.5 text-sm text-brand-cream/85">{children}</ul>
  </div>
);

export const Footer = () => (
  <footer data-testid="site-footer" className="relative overflow-hidden bg-[#1B4645] pt-20 text-brand-cream">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light onClick={go("home")} />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-brand-cream/85">
            A pediatric and gynaecology clinic in Kautha, Nanded, caring for women and children with warmth and attention.
          </p>
          <div className="mt-6 space-y-2 text-sm">
            <a href={CLINIC.phoneTel} data-testid="footer-call-link" className="block font-bold text-brand-cream hover:text-brand-peach">+91 {CLINIC.phoneDisplay}</a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" data-testid="footer-whatsapp-link" className="block font-bold text-brand-cream hover:text-brand-peach">Message on WhatsApp</a>
            <address className="not-italic leading-relaxed text-brand-cream/80">{CLINIC.address}</address>
          </div>
        </div>
        <div className="lg:col-span-2">
          <Col title="Explore">
            {NAV.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} onClick={go(n.id)} data-testid={`footer-link-${n.id}`} className="hover:text-brand-peach">{n.label}</a></li>
            ))}
          </Col>
        </div>
        <div className="lg:col-span-3">
          <Col title="Pediatrics">
            {PEDIATRIC_SERVICES.map((s) => <li key={s.title}><a href="#services" onClick={go("services")} className="hover:text-brand-peach">{s.title}</a></li>)}
          </Col>
        </div>
        <div className="lg:col-span-3">
          <Col title="Gynecology">
            {GYNEC_SERVICES.map((s) => <li key={s.title}><a href="#services" onClick={go("services")} className="hover:text-brand-peach">{s.title}</a></li>)}
          </Col>
        </div>
      </div>
      <p aria-hidden="true" className="mt-20 select-none whitespace-nowrap font-serif text-[18vw] leading-[0.8] text-brand-cream/[0.07] lg:text-[13rem]">
        Samarth
      </p>
      <div className="flex flex-col gap-2 border-t border-brand-cream/15 py-6 text-xs text-brand-cream/75 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Shri Samarth Clinic, Nanded. All rights reserved.</p>
        <p>Information on this website is general and not a substitute for a medical consultation.</p>
      </div>
    </div>
  </footer>
);
