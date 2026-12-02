const ITEMS = [
  "Pediatric care",
  "Women's healthcare",
  "Rated 5.0 on Google",
  "Newborn & infant care",
  "Pregnancy consultation",
  "Kautha, Nanded",
];

const Row = ({ hidden }) => (
  <div className="flex shrink-0 items-center" aria-hidden={hidden}>
    {ITEMS.map((t, i) => (
      <span key={i} className="flex items-center">
        <span className={`px-8 font-serif text-3xl sm:text-5xl ${i % 2 ? "italic text-brand-peach" : "text-brand-cream"}`}>{t}</span>
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-brand-teal" aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12C7 11 11 7 12 0z" /></svg>
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <section data-testid="editorial-marquee" aria-label="Clinic highlights" className="relative overflow-hidden bg-brand-deep py-8 sm:py-10">
    <div className="marquee flex w-max">
      <Row />
      <Row hidden />
    </div>
  </section>
);
