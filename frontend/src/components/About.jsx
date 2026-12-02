import { HeartHandshake, Home, UserRound, Users } from "lucide-react";
import { Reveal, ImageReveal, Eyebrow } from "./Reveal";
import { scrollToId } from "../lib/scroll";

const POINTS = [
  { icon: HeartHandshake, t: "Compassionate patient care", d: "Every visit begins with listening." },
  { icon: Home, t: "A welcoming environment", d: "A calm space for parents, children and women." },
  { icon: UserRound, t: "Personalized attention", d: "Advice shaped around each patient." },
  { icon: Users, t: "Care for the whole family", d: "Mothers, women and children under one roof." },
];

export const About = () => (
  <section id="about" data-testid="about-section" className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
    <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
      <div className="relative lg:col-span-5">
        <ImageReveal
          src="/images/about.webp"
          alt="Mother and baby during a caring clinic visit"
          testId="about-photo"
          className="aspect-[4/5] rounded-[2.5rem] rounded-tr-[9rem]"
        />
        <div className="absolute -bottom-6 -right-2 hidden w-40 overflow-hidden rounded-[1.5rem] border-[6px] border-brand-cream shadow-xl sm:block lg:-right-10">
          <img src="/images/hands.webp" alt="A parent's hand holding a baby's tiny hand" loading="lazy" className="aspect-square w-full object-cover" />
        </div>
      </div>
      <div className="lg:col-span-7">
        <Reveal><Eyebrow>About the clinic</Eyebrow></Reveal>
        <Reveal delay={0.1}>
          <h2 data-testid="about-headline" className="mt-6 font-serif text-4xl leading-[1.08] text-brand-deep sm:text-5xl lg:text-6xl">
            Healthcare That Feels <em className="italic text-brand-teal-dark">Like Family.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <div data-testid="about-story-text" className="mt-7 max-w-2xl space-y-4 text-base leading-relaxed text-brand-ink/80 sm:text-lg">
            <p>
              Shri Samarth Clinic in Kautha, Nanded is a pediatric and gynaecology clinic devoted to two of life's most important
              journeys: a woman's health and a child's growing years.
            </p>
            <p>
              We believe good healthcare starts with feeling at ease. Whether you are a new parent with questions, an expecting
              mother, or a woman looking for trusted advice, you are welcomed with patience, warmth and respect.
            </p>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {POINTS.map((p, i) => (
            <Reveal key={p.t} delay={0.1 + i * 0.08} className="flex gap-4 border-t border-brand-deep/15 pt-5">
              <p.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-deep" strokeWidth={1.7} />
              <div>
                <p className="font-bold text-brand-ink">{p.t}</p>
                <p className="mt-1 text-sm text-brand-ink/75">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.3}>
          <button type="button" onClick={() => scrollToId("contact")} data-testid="about-contact-cta" className="link-underline mt-10 text-base font-bold text-brand-deep">
            Visit us in Kautha, Nanded →
          </button>
        </Reveal>
      </div>
    </div>
  </section>
);
