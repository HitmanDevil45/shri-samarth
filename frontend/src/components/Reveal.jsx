import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, delay = 0, y = 28, className = "", as = "div" }) => {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </M>
  );
};

export const ImageReveal = ({ src, alt, className = "", imgClassName = "", testId }) => (
  <motion.div
    className={`overflow-hidden ${className}`}
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.6 }}
  >
    <motion.img
      data-testid={testId}
      src={src}
      alt={alt}
      loading="lazy"
      className={`h-full w-full object-cover ${imgClassName}`}
      initial={{ scale: 1.18 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1.6, ease: EASE }}
    />
  </motion.div>
);

export const Eyebrow = ({ children, light = false }) => (
  <p className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] ${light ? "text-brand-peach" : "text-brand-deep"}`}>
    <span className={`h-px w-8 ${light ? "bg-brand-peach" : "bg-brand-teal"}`} />
    {children}
  </p>
);

export const Stars = ({ className = "h-4 w-4" }) => (
  <span className="inline-flex gap-0.5" aria-label="5 out of 5 stars">
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} viewBox="0 0 20 20" className={`${className} fill-[#E8A33D]`} aria-hidden="true">
        <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
      </svg>
    ))}
  </span>
);
