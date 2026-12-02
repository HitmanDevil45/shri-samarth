import { useState } from "react";
import { Send, Info } from "lucide-react";
import { waLink } from "../data/clinic";

const EMPTY = { name: "", phone: "", category: "", date: "", message: "" };
const today = () => new Date().toISOString().split("T")[0];

const Field = ({ label, id, error, children }) => (
  <div>
    <label htmlFor={id} className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-brand-ink/80">{label}</label>
    {children}
    {error && <p data-testid={`form-error-${id}`} className="mt-1.5 text-xs font-semibold text-[#B23A2E]">{error}</p>}
  </div>
);

export const AppointmentForm = () => {
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 2) er.name = "Please enter the patient's name.";
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, "").slice(-10)) || f.phone.replace(/\D/g, "").length < 10) er.phone = "Please enter a valid 10-digit mobile number.";
    if (!f.category) er.category = "Please choose a category.";
    if (!f.date) er.date = "Please choose a preferred date.";
    setErrors(er);
    if (Object.keys(er).length) return;
    const d = new Date(f.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
    const text = [
      "Hello Shri Samarth Clinic, I would like to request an appointment.",
      "",
      `Patient Name: ${f.name.trim()}`,
      `Phone: ${f.phone.trim()}`,
      `Category: ${f.category}`,
      `Preferred Date: ${d}`,
      f.message.trim() ? `Message: ${f.message.trim()}` : null,
      "",
      "Please confirm availability. Thank you.",
    ].filter((l) => l !== null).join("\n");
    window.open(waLink(text), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const input = "w-full rounded-2xl border border-brand-deep/15 bg-brand-cream px-4 py-3.5 text-base text-brand-ink placeholder:text-brand-ink/50 transition-[border-color,box-shadow] focus:border-brand-deep focus:outline-none focus:ring-4 focus:ring-brand-teal/25";

  return (
    <form onSubmit={submit} noValidate data-testid="appointment-form" className="rounded-[2rem] border border-brand-deep/10 bg-white p-6 shadow-[0_30px_80px_-40px_rgba(36,92,90,0.4)] sm:p-10">
      <p className="font-serif text-3xl text-brand-deep">Request an appointment</p>
      <p className="mt-2 text-sm text-brand-ink/75">Your details open in WhatsApp as a message to the clinic.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field label="Patient Name" id="name" error={errors.name}>
          <input id="name" data-testid="form-input-name" className={input} value={f.name} onChange={set("name")} placeholder="Full name" autoComplete="name" />
        </Field>
        <Field label="Phone Number" id="phone" error={errors.phone}>
          <input id="phone" type="tel" inputMode="numeric" data-testid="form-input-phone" className={input} value={f.phone} onChange={set("phone")} placeholder="10-digit mobile" autoComplete="tel" maxLength={14} />
        </Field>
        <Field label="Patient Category" id="category" error={errors.category}>
          <div role="radiogroup" aria-label="Patient Category" className="grid grid-cols-2 gap-2">
            {["Pediatrics", "Gynecology"].map((c) => (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={f.category === c}
                data-testid={`form-category-${c.toLowerCase()}`}
                onClick={() => setF({ ...f, category: c })}
                className={`rounded-2xl border px-3 py-3.5 text-sm font-bold transition-colors ${f.category === c ? "border-brand-deep bg-brand-deep text-brand-cream" : "border-brand-deep/15 bg-brand-cream text-brand-deep hover:bg-brand-sage"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </Field>
        <Field label="Preferred Date" id="date" error={errors.date}>
          <input id="date" type="date" min={today()} data-testid="form-input-date" className={input} value={f.date} onChange={set("date")} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Message (Optional)" id="message">
            <textarea id="message" rows={3} data-testid="form-input-message" className={`${input} resize-none`} value={f.message} onChange={set("message")} placeholder="Briefly describe the reason for your visit" />
          </Field>
        </div>
      </div>
      <button type="submit" data-testid="form-submit-whatsapp" className="btn-primary mt-8 w-full justify-center py-4 text-base">
        Send Enquiry on WhatsApp <Send className="h-4 w-4" />
      </button>
      <p data-testid="form-confirmation-note" className={`mt-5 flex gap-2.5 rounded-2xl p-4 text-sm leading-relaxed ${sent ? "bg-brand-peach text-brand-ink" : "bg-brand-sage text-brand-ink/85"}`}>
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" />
        {sent
          ? "WhatsApp has opened with your enquiry. Please press send in WhatsApp. Your appointment is not booked until the clinic replies to confirm."
          : "This is an appointment enquiry, not a confirmed booking. The clinic will reply to confirm your date and time."}
      </p>
    </form>
  );
};
