import { ArrowRight } from "lucide-react";
import { Reveal, ImageReveal, Eyebrow } from "./Reveal";
import { scrollToId } from "../lib/scroll";

const STAGES = [
  { t: "Adolescence", d: "Menstrual health and first consultations, handled with sensitivity." },
  { t: "Pregnancy", d: "Pregnancy and antenatal consultations for a calmer journey." },
  { t: "Everyday wellness", d: "PCOS/PCOD guidance and preventive check-ups for women." },
];

export const Gynecology = () => (
  <section id="gynecology" data-testid="gynecology-section" className="relative overflow-hidden bg-brand-cream py-20 lg:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:order-2">
          <Reveal><Eyebrow>Gynecology · Women's healthcare</Eyebrow></Reveal>
          <Reveal delay={0.1}>
            <h2 data-testid="gynecology-headline" className="mt-6 font-serif text-4xl leading-[1.06] text-brand-deep sm:text-5xl lg:text-6xl">
              Care for Her, <em className="italic text-brand-teal-dark">At Every Stage</em> of Life.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-base leading-relaxed text-brand-ink/80 sm:text-lg">
              Thoughtful and compassionate healthcare for women, supporting their health and well-being through every stage of life.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <button type="button" onClick={() => scrollToId("contact")} data-testid="gynecology-cta-book" className="btn-primary mt-9 px-7 py-4">
              Book Appointment <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>
        <div className="grid gap-5 sm:grid-cols-5 lg:col-span-7 lg:order-1">
          <ImageReveal
            src="/images/gyn.webp"
            alt="Expecting mother cradling her pregnancy bump"
            testId="gynecology-photo"
            className="aspect-[4/5] rounded-[2.5rem] rounded-bl-[8rem] sm:col-span-3 sm:aspect-auto sm:min-h-[30rem]"
          />
          <div className="flex flex-col gap-5 sm:col-span-2">
            <ImageReveal src="/images/consult.webp" alt="Doctor in conversation with a woman patient" className="aspect-[4/3] rounded-[2rem] sm:aspect-square" />
            <div className="flex flex-1 flex-col justify-end rounded-[2rem] bg-brand-peach p-7">
              <p className="font-serif text-2xl leading-snug text-brand-deep">“A private space to talk openly about your health.”</p>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-ink/75">Our promise of care</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-brand-deep/10 bg-brand-deep/10 md:grid-cols-3">
        {STAGES.map((s, i) => (
          <Reveal key={s.t} delay={i * 0.1} className="group bg-white p-8 transition-colors duration-500 hover:bg-brand-sage">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-ink/70">Stage 0{i + 1}</p>
            <p className="mt-4 font-serif text-3xl text-brand-deep">{s.t}</p>
            <p className="mt-3 text-sm leading-relaxed text-brand-ink/75">{s.d}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
