import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { MessageSquareHeart, Star, Baby, HeartHandshake } from "lucide-react";
import { CLINIC } from "../data/clinic";

const Counter = ({ to, decimals = 0, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(to);
  useEffect(() => {
    if (!inView) return undefined;
    const c = animate(0, to, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setVal(v) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{val.toFixed(decimals)}{suffix}</span>;
};

const ITEMS = [
  { id: "reviews", icon: MessageSquareHeart, value: <Counter to={CLINIC.reviews} suffix="+" />, label: "Google Reviews", sub: "Shared by families who visited the clinic" },
  { id: "rating", icon: Star, value: <Counter to={5} decimals={1} />, label: "Star Rating", sub: "Every review rated five stars on Google" },
  { id: "pediatric", icon: Baby, value: "Children", label: "Pediatric Care", sub: "Attentive care for newborns, infants and kids" },
  { id: "women", icon: HeartHandshake, value: "Women", label: "Women's Healthcare", sub: "Gynecology and pregnancy consultation" },
];

export const Highlights = () => (
  <section aria-label="Clinic highlights" className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
    <div className="grid grid-cols-1 overflow-hidden rounded-[2rem] border border-brand-deep/10 bg-white/70 sm:grid-cols-2 lg:grid-cols-4">
      {ITEMS.map((it, i) => (
        <motion.div
          key={it.id}
          data-testid={`trust-counter-${it.id}`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="group relative border-brand-deep/10 p-8 transition-colors duration-500 hover:bg-brand-sage/60 sm:p-10 [&:not(:last-child)]:border-b sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:[&:not(:last-child)]:border-r"
        >
          <it.icon className="h-6 w-6 text-brand-deep transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.6} />
          <p className="mt-8 font-serif text-5xl text-brand-deep">{it.value}</p>
          <p className="mt-3 text-sm font-extrabold uppercase tracking-[0.16em] text-brand-ink">{it.label}</p>
          <p className="mt-2 text-sm leading-relaxed text-brand-ink/75">{it.sub}</p>
        </motion.div>
      ))}
    </div>
  </section>
);
