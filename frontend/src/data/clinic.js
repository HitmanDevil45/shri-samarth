import {
  Stethoscope, TrendingUp, Syringe, Baby, Apple, Thermometer,
  HeartPulse, CalendarHeart, Flower2, Droplets, Activity, ShieldCheck,
} from "lucide-react";

export const CLINIC = {
  name: "Shri Samarth Clinic",
  category: "Pediatrician & Gynaecologist",
  phoneDisplay: "90307 98307",
  phoneTel: "tel:+919030798307",
  whatsapp: "919030798307",
  address:
    "SAMARTH CLINIC NARSINH CHOWK, Old Kautha Rd, opposite SBI BANK, Kautha, Nanded, Maharashtra 431603",
  rating: 5.0,
  reviews: 81,
  reviewsUrl:
    "https://www.google.com/search?q=shri+samarth+clinic(pediatrician+and+gynaecologist)+reviews",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=SAMARTH+CLINIC+NARSINH+CHOWK+Old+Kautha+Rd+opposite+SBI+BANK+Kautha+Nanded+Maharashtra+431603",
  mapEmbed:
    "https://maps.google.com/maps?q=SAMARTH%20CLINIC%20NARSINH%20CHOWK%2C%20Old%20Kautha%20Rd%2C%20opposite%20SBI%20BANK%2C%20Kautha%2C%20Nanded%2C%20Maharashtra%20431603&z=16&output=embed",
};

export const waLink = (text = "Hello Shri Samarth Clinic, I would like to enquire about an appointment.") =>
  `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "services", label: "Services" },
  { id: "pediatrics", label: "Pediatrics" },
  { id: "gynecology", label: "Gynecology" },
  { id: "reviews", label: "Testimonials" },
  { id: "contact", label: "Contact Us" },
];

export const PEDIATRIC_SERVICES = [
  { icon: Stethoscope, title: "General Pediatric Consultation", desc: "Unhurried check-ups where your child's health questions are heard and answered clearly." },
  { icon: TrendingUp, title: "Child Growth & Development Monitoring", desc: "Keeping an eye on height, weight and milestones as your child grows." },
  { icon: Syringe, title: "Childhood Vaccination", desc: "Guidance on your child's vaccination schedule, explained simply for parents." },
  { icon: Baby, title: "Newborn & Infant Care", desc: "Gentle support for the first weeks and months, from feeding to sleep." },
  { icon: Apple, title: "Nutritional Guidance", desc: "Practical, age-appropriate food advice for healthy eating habits." },
  { icon: Thermometer, title: "General Childhood Illness Consultation", desc: "Care for common concerns like fever, cough, cold and tummy troubles." },
];

export const GYNEC_SERVICES = [
  { icon: HeartPulse, title: "General Gynecological Consultation", desc: "A private, comfortable space to discuss any women's health concern." },
  { icon: CalendarHeart, title: "Pregnancy Care & Consultation", desc: "Calm, caring guidance for expecting mothers through every trimester." },
  { icon: Flower2, title: "Antenatal Care", desc: "Regular check-ins before birth to support the health of mother and baby." },
  { icon: Droplets, title: "Menstrual Health Consultation", desc: "Help with irregular, painful or heavy periods, discussed without hesitation." },
  { icon: Activity, title: "PCOS/PCOD Consultation", desc: "Understanding symptoms and lifestyle steps with thoughtful medical advice." },
  { icon: ShieldCheck, title: "Women's Preventive Healthcare", desc: "Routine check-ups and screenings advice to stay ahead of health concerns." },
];
