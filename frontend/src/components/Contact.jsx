import { Phone, MapPin, MessageCircle, Navigation } from "lucide-react";
import { CLINIC, waLink } from "../data/clinic";
import { Reveal, Eyebrow } from "./Reveal";
import { AppointmentForm } from "./AppointmentForm";

export const Contact = () => (
  <section id="contact" data-testid="contact-section" className="relative bg-brand-sage/70 py-20 lg:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Reveal><Eyebrow>Contact &amp; appointments</Eyebrow></Reveal>
          <Reveal delay={0.1}>
            <h2 data-testid="contact-headline" className="mt-6 font-serif text-4xl leading-[1.06] text-brand-deep sm:text-5xl lg:text-6xl">
              Your Health Journey <em className="italic text-brand-teal-dark">Starts Here.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 space-y-6">
            <p className="font-serif text-2xl text-brand-ink">{CLINIC.name}</p>
            <a href={CLINIC.phoneTel} data-testid="contact-call-link" className="group flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-deep text-brand-cream transition-transform duration-300 group-hover:scale-110"><Phone className="h-5 w-5" /></span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.16em] text-brand-ink/70">Call the clinic</span>
                <span className="block text-xl font-extrabold text-brand-deep">{CLINIC.phoneDisplay}</span>
              </span>
            </a>
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-deep/20 text-brand-deep"><MapPin className="h-5 w-5" /></span>
              <address data-testid="contact-address" className="not-italic leading-relaxed text-brand-ink/85">{CLINIC.address}</address>
            </div>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" data-testid="contact-whatsapp-button" className="btn-whatsapp justify-center">
                <MessageCircle className="h-4 w-4" /> WhatsApp Appointment
              </a>
              <a href={CLINIC.mapsUrl} target="_blank" rel="noopener noreferrer" data-testid="contact-directions-button" className="btn-ghost justify-center">
                <Navigation className="h-4 w-4" /> Get Directions
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="lg:col-span-7">
          <AppointmentForm />
        </Reveal>
      </div>
      <Reveal delay={0.1}>
        <div className="mt-14 overflow-hidden rounded-[2rem] border border-brand-deep/10 bg-white p-2">
          <iframe
            title="Shri Samarth Clinic location on Google Maps"
            data-testid="contact-map-embed"
            src={CLINIC.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[340px] w-full rounded-[1.6rem] grayscale-[35%] sm:h-[420px]"
          />
        </div>
      </Reveal>
    </div>
  </section>
);
