import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { CLINIC } from "../data/clinic";
import { scrollToId } from "../lib/scroll";
import { Stars } from "./Reveal";

const EASE = [0.22, 1, 0.36, 1];
const LINES = [["Compassionate"], ["Care for ", { em: "Every" }], ["Stage of Life."]];

const MaskLine = ({ children, i }) => (
  <span className="block overflow-hidden pb-[0.08em]">
    <motion.span
      className="block"
      initial={{ y: "110%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1.1, delay: 0.25 + i * 0.14, ease: EASE }}
    >
      {children}
    </motion.span>
  </span>
);

const fade = (d) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: d, ease: EASE },
});

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const blobY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <section id="home" ref={ref} data-testid="hero-section" className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
      <motion.div style={{ y: blobY }} aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="blob absolute -left-24 top-24 h-72 w-72 bg-brand-sage" />
        <div className="blob blob-delay absolute right-[-6rem] top-10 h-[28rem] w-[28rem] bg-brand-peach/70" />
      </motion.div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6 xl:col-span-6">
          <motion.p {...fade(0.1)} className="mb-7 inline-flex items-center gap-2 rounded-full border border-brand-deep/15 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-deep backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-teal" /> Pediatrician &amp; Gynaecologist · Nanded
          </motion.p>
          <h1 data-testid="hero-headline" className="font-serif text-[2.9rem] leading-[1.02] tracking-tight text-brand-deep sm:text-6xl lg:text-[4.6rem] xl:text-[5.2rem]">
            {LINES.map((parts, i) => (
              <MaskLine key={i} i={i}>
                {parts.map((p, j) => (typeof p === "string" ? p : <em key={j} className="italic text-brand-teal-dark">{p.em}</em>))}
              </MaskLine>
            ))}
          </h1>
          <motion.p {...fade(0.75)} data-testid="hero-subheadline" className="mt-7 max-w-lg text-base leading-relaxed text-brand-ink/80 sm:text-lg">
            Dedicated healthcare for women and children, where your family's health, comfort, and happiness come first.
          </motion.p>
          <motion.div {...fade(0.9)} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="button" onClick={() => scrollToId("contact")} data-testid="hero-cta-book-appointment" className="btn-primary justify-center px-7 py-4 text-base">
              Book an Appointment <ArrowRight className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => scrollToId("services")} data-testid="hero-cta-explore-services" className="btn-ghost justify-center px-7 py-4 text-base">
              Explore Our Services
            </button>
          </motion.div>
          <motion.p {...fade(1.05)} className="mt-10 flex items-start gap-2 text-sm text-brand-ink/75">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" />
            Narsinh Chowk, Old Kautha Rd, opposite SBI Bank, Kautha, Nanded
          </motion.p>
        </div>

        <div className="relative lg:col-span-6" style={{ perspective: 1200 }} onMouseMove={onMove} onMouseLeave={onLeave}>
          <motion.div
            style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
            initial={{ clipPath: "inset(100% 0% 0% 0% round 999px 999px 40px 40px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 40px 40px)" }}
            transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
            className="relative mx-auto aspect-[4/5] w-full max-w-[30rem] overflow-hidden rounded-t-full rounded-b-[2.5rem] bg-brand-sage shadow-[0_40px_80px_-30px_rgba(36,92,90,0.45)]"
          >
            <motion.img
              style={{ y: imgY, scale: 1.15 }}
              src="/images/hero.webp"
              alt="Doctor caring for a baby held by the mother during a clinic visit"
              data-testid="hero-main-photo"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/25 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            data-testid="hero-badge-rating"
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, duration: 0.9, ease: EASE }}
            className="float-a absolute bottom-10 left-0 rounded-3xl border border-white/60 bg-white/85 p-4 pr-6 shadow-xl backdrop-blur-xl sm:left-4 lg:-left-6"
          >
            <p className="font-serif text-4xl leading-none text-brand-deep">5.0</p>
            <Stars className="mt-2 h-3.5 w-3.5" />
            <p className="mt-1.5 text-xs font-semibold text-brand-ink/75">Google Rating</p>
          </motion.div>
          <motion.div
            data-testid="hero-badge-reviews"
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4, duration: 0.9, ease: EASE }}
            className="float-b absolute right-0 top-16 flex items-center gap-3 rounded-full border border-white/60 bg-white/85 py-2.5 pl-2.5 pr-5 shadow-xl backdrop-blur-xl sm:right-4 lg:-right-2"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-peach">
              <Star className="h-4 w-4 fill-brand-deep text-brand-deep" />
            </span>
            <span className="leading-tight">
              <span className="block text-base font-extrabold text-brand-deep">{CLINIC.reviews}+</span>
              <span className="block text-xs font-semibold text-brand-ink/75">Happy Reviews</span>
            </span>
          </motion.div>
          <svg aria-hidden="true" viewBox="0 0 120 120" className="spin-slow absolute -top-4 left-6 hidden h-28 w-28 sm:block">
            <defs><path id="circ" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
            <text className="fill-brand-deep text-[10.5px] font-bold uppercase tracking-[0.32em]">
              <textPath href="#circ">Women · Children · Families · Care ·</textPath>
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
};
