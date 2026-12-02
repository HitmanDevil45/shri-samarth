import { useState } from "react";
import { motion } from "framer-motion";
import { PEDIATRIC_SERVICES, GYNEC_SERVICES } from "../data/clinic";
import { Reveal, Eyebrow } from "./Reveal";

const TABS = [
  { id: "pediatrics", label: "Pediatrics", sub: "Child Healthcare", items: PEDIATRIC_SERVICES, tint: "bg-brand-sage" },
  { id: "gynecology", label: "Gynecology", sub: "Women's Healthcare", items: GYNEC_SERVICES, tint: "bg-brand-peach" },
];

const ServiceCard = ({ s, i, tint, cat }) => (
  <motion.article
    data-testid={`service-card-${cat}-${i + 1}`}
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
    className="service-card group relative flex flex-col rounded-[1.75rem] border border-brand-deep/10 bg-white p-7 sm:p-8"
  >
    <div className="flex items-start justify-between">
      <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${tint} transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110`}>
        <s.icon className="h-6 w-6 text-brand-deep" strokeWidth={1.6} />
      </span>
      <span className="font-serif text-lg text-brand-ink/40">0{i + 1}</span>
    </div>
    <h3 className="mt-8 font-serif text-2xl leading-snug text-brand-deep">{s.title}</h3>
    <p className="mt-3 text-sm leading-relaxed text-brand-ink/75">{s.desc}</p>
  </motion.article>
);

export const Services = () => {
  const [tab, setTab] = useState("pediatrics");
  const active = TABS.find((t) => t.id === tab);
  return (
    <section id="services" data-testid="services-section" className="relative bg-white/60 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal><Eyebrow>Our services</Eyebrow></Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 max-w-2xl font-serif text-4xl leading-[1.08] text-brand-deep sm:text-5xl lg:text-6xl">
                Two specialities, <em className="italic text-brand-teal-dark">one caring</em> clinic.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <div role="tablist" aria-label="Service categories" className="inline-flex rounded-full border border-brand-deep/15 bg-brand-cream p-1.5">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={tab === t.id}
                  data-testid={`services-filter-${t.id}`}
                  onClick={() => setTab(t.id)}
                  className="relative rounded-full px-5 py-3 text-sm font-bold sm:px-7"
                >
                  {tab === t.id && (
                    <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-brand-deep" transition={{ type: "spring", stiffness: 300, damping: 30 }} />
                  )}
                  <span className={`relative transition-colors ${tab === t.id ? "text-brand-cream" : "text-brand-deep"}`}>{t.label}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
        <p className="mt-10 font-serif text-xl italic text-brand-ink/80">{active.label} — {active.sub}</p>
        <div key={tab} className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {active.items.map((s, i) => (
            <ServiceCard key={s.title} s={s} i={i} tint={active.tint} cat={tab} />
          ))}
        </div>
        <p data-testid="services-disclaimer" className="mt-8 text-sm text-brand-ink/70">
          Service list is indicative. Please call or message the clinic to confirm availability before your visit.
        </p>
      </div>
    </section>
  );
};
