import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal, ImageReveal, Eyebrow } from "./Reveal";
import { scrollToId } from "../lib/scroll";

const STAGES = [
  { n: "Newborn", d: "The first gentle check-ups" },
  { n: "Infant", d: "Feeding, sleep and vaccinations" },
  { n: "Toddler", d: "Growth and early milestones" },
  { n: "Growing up", d: "Nutrition and everyday illnesses" },
];

export const Pediatrics = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  return (
    <section id="pediatrics" ref={ref} data-testid="pediatrics-section" className="relative overflow-hidden bg-brand-sage py-20 lg:py-28">
      <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute -right-24 -top-24 h-96 w-96 opacity-70">
        <path fill="#F5D6C8" d="M323 85c39 43 50 115 22 170s-96 92-162 88S54 296 38 236 43 107 92 67s192-25 231 18z" />
      </svg>
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal><Eyebrow>Pediatrics · Child healthcare</Eyebrow></Reveal>
          <Reveal delay={0.1}>
            <h2 data-testid="pediatrics-headline" className="mt-6 font-serif text-4xl leading-[1.06] text-brand-deep sm:text-5xl lg:text-6xl">
              Little Smiles Deserve <em className="italic text-brand-teal-dark">the Best Care.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-brand-ink/80 sm:text-lg">
              From newborn care to growing-up milestones, give your child the attention and healthcare they deserve.
            </p>
          </Reveal>
          <ol className="mt-10 space-y-0">
            {STAGES.map((s, i) => (
              <Reveal key={s.n} delay={0.1 + i * 0.08} as="li" className="group flex items-center gap-5 border-t border-brand-deep/15 py-4 last:border-b">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-deep/25 text-sm font-bold text-brand-deep transition-colors duration-300 group-hover:bg-brand-deep group-hover:text-brand-cream">
                  {i + 1}
                </span>
                <span className="font-serif text-2xl text-brand-deep">{s.n}</span>
                <span className="ml-auto hidden text-right text-sm text-brand-ink/75 sm:block">{s.d}</span>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.3}>
            <button type="button" onClick={() => scrollToId("contact")} data-testid="pediatrics-cta-contact" className="btn-primary mt-10 px-7 py-4">
              Contact the clinic for your child <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>
        <div className="relative mx-auto w-full max-w-lg">
          <ImageReveal src="/images/peds.webp" alt="Doctor gently checking a baby with a stethoscope" testId="pediatrics-photo" className="aspect-[4/5] rounded-full" />
          <motion.div style={{ y }} className="absolute -bottom-4 -left-2 w-36 overflow-hidden rounded-[2rem] border-[6px] border-brand-sage shadow-xl sm:w-44">
            <img src="/images/mother.webp" alt="Smiling mother lifting her baby" loading="lazy" className="aspect-[3/4] w-full object-cover" />
          </motion.div>
          <div className="float-a absolute right-0 top-10 rounded-2xl bg-white px-5 py-4 shadow-lg">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-ink/70">For</p>
            <p className="font-serif text-xl text-brand-deep">every milestone</p>
          </div>
        </div>
      </div>
    </section>
  );
};
