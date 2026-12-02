import { Reveal, Eyebrow } from "./Reveal";

const POINTS = [
  { t: "Patient-first approach", d: "Your concerns set the pace of every consultation." },
  { t: "Dedicated care for women and children", d: "A clinic focused on the health of mothers, women and kids." },
  { t: "Comfortable and welcoming environment", d: "A calm, friendly space where families feel at ease." },
  { t: "Focus on preventive healthcare", d: "Guidance that helps you stay healthy, not just get better." },
  { t: "Compassionate consultation experience", d: "Clear explanations, kind words and time for your questions." },
];

export const WhyUs = () => (
  <section data-testid="why-us-section" aria-labelledby="why-heading" className="relative bg-brand-deep py-20 text-brand-cream lg:py-28">
    <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-32">
          <Reveal><Eyebrow light>Why families choose us</Eyebrow></Reveal>
          <Reveal delay={0.1}>
            <h2 id="why-heading" className="mt-6 font-serif text-4xl leading-[1.06] sm:text-5xl lg:text-6xl">
              Your Family's Health <em className="italic text-brand-peach">Matters.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-brand-cream/85 sm:text-lg">
              Five simple promises that shape how we care for every woman and child who walks through our door.
            </p>
          </Reveal>
        </div>
      </div>
      <ul className="lg:col-span-7">
        {POINTS.map((p, i) => (
          <Reveal key={p.t} as="li" delay={i * 0.06} className="why-row group grid grid-cols-[3.5rem_1fr] gap-4 border-t border-brand-cream/15 py-8 last:border-b sm:grid-cols-[5rem_1fr]">
            <span className="font-serif text-3xl italic text-brand-teal sm:text-4xl">0{i + 1}</span>
            <div>
              <p className="font-serif text-2xl leading-snug transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">{p.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-brand-cream/80 sm:text-base">{p.d}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);
