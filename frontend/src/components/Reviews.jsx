import { ArrowUpRight, Quote } from "lucide-react";
import { CLINIC } from "../data/clinic";
import { Reveal, Eyebrow, Stars } from "./Reveal";

export const Reviews = () => (
  <section id="reviews" data-testid="reviews-section" className="relative overflow-hidden py-20 lg:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <Reveal className="flex justify-center"><Eyebrow>Google reviews</Eyebrow></Reveal>
      <Reveal delay={0.1}>
        <div data-testid="reviews-card" className="relative mx-auto mt-10 max-w-5xl overflow-hidden rounded-[2.5rem] border border-brand-deep/10 bg-white px-6 py-14 text-center shadow-[0_30px_80px_-40px_rgba(36,92,90,0.35)] sm:px-14 sm:py-20">
          <div aria-hidden="true" className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-brand-peach/60 blur-2xl" />
          <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-brand-sage blur-2xl" />
          <Quote className="relative mx-auto h-10 w-10 text-brand-teal" strokeWidth={1.4} />
          <p className="relative mt-6 font-serif text-[6rem] leading-none text-brand-deep sm:text-[9rem]">5.0</p>
          <div className="relative mt-4 flex justify-center"><Stars className="h-7 w-7" /></div>
          <p data-testid="reviews-summary" className="relative mx-auto mt-6 max-w-xl font-serif text-2xl leading-snug text-brand-ink sm:text-3xl">
            Rated 5.0 out of 5 based on {CLINIC.reviews} Google Reviews.
          </p>
          <p className="relative mx-auto mt-4 max-w-lg text-sm text-brand-ink/75">
            Every review on Google gives Shri Samarth Clinic five stars. Read what families have shared in their own words.
          </p>
          <a
            href={CLINIC.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="reviews-view-google-button"
            className="btn-primary relative mt-10 px-7 py-4"
          >
            View Google Reviews <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);
