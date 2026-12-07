import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { getTheme } from '../data/themes';
import AiConcierge from './AiConcierge';

const API_URL = import.meta.env.VITE_API_URL || '';

export default function ClinicLanding({ client, slug, studio, isPreview }) {
  const theme = getTheme(client.theme);
  const [chatOpen, setChatOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: client.services[0]?.name || '',
    preferredTime: 'Morning (9 AM – 12 PM)',
  });
  const [submitted, setSubmitted] = useState(false);

  async function handleBookSubmit(e) {
    e.preventDefault();
    if (API_URL) {
      try {
        await fetch(`${API_URL}/api/leads`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            clinic_slug: slug,
            name: formData.name,
            phone: formData.phone,
            service: formData.service,
            preferred_time: formData.preferredTime,
            source: 'booking_form',
          }),
        });
      } catch {
        // Keep preview smooth even without backend
      }
    }
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {isPreview && (
        <div className="border-b border-stone-800 bg-stone-950 px-4 py-2.5 text-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-semibold text-emerald-300">
                <Sparkles className="h-3 w-3" /> Live Redesign Preview
              </span>
              <span className="text-stone-300">
                Prepared for <strong className="text-white">{client.name}</strong> by {studio.founder} ({studio.credential})
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden text-stone-400 sm:inline">
                Launch on your domain in {studio.turnaround} · {studio.offerPrice} flat
              </span>
              <a
                href={studio.whatsappOrCalendly}
                target={studio.whatsappOrCalendly.startsWith('http') ? '_blank' : undefined}
                rel={studio.whatsappOrCalendly.startsWith('http') ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 font-semibold text-stone-950 hover:bg-stone-200"
              >
                Claim This Site <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div>
            <span className="text-lg font-bold tracking-tight text-stone-900">{client.shortName}</span>
            <span className="ml-2 hidden text-xs font-medium text-stone-500 sm:inline">{client.city}</span>
          </div>
          <nav className="hidden items-center gap-7 text-sm font-medium text-stone-600 md:flex">
            <a href="#treatments" className="hover:text-stone-900">Treatments</a>
            <a href="#reviews" className="hover:text-stone-900">Patient Reviews</a>
            <a href="#book" className="hover:text-stone-900">Book Online</a>
          </nav>
          <div className="flex items-center gap-2.5">
            {client.phone && (
              <a
                href={`tel:${client.phone}`}
                className="hidden items-center gap-1.5 rounded-full border border-stone-200 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 sm:inline-flex"
              >
                <Phone className="h-3.5 w-3.5" /> {client.phone}
              </a>
            )}
            <a
              href="#book"
              className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${theme.primaryBtn}`}
            >
              Book Visit
            </a>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className={`mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${theme.badgeBg}`}>
              <Star className="h-3.5 w-3.5 fill-current" />
              {client.rating && client.reviewCount ? (
                <>
                  <span>{client.rating} ★ Rated</span>
                  <span className="opacity-60">•</span>
                  <span>{client.reviewCount}+ Verified Local Patients</span>
                </>
              ) : (
                <span>{client.category} · Accepting New Patients in {client.city}</span>
              )}
            </div>

            <h1 className="font-serif-display text-4xl leading-[1.06] tracking-tight text-stone-950 sm:text-6xl">
              {client.name}: <span className="italic">Confidence</span> Starts With Effortless Care.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              {client.tagline} Book in 30 seconds or get instant answers from our 24/7 patient concierge.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#book"
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold shadow-sm transition ${theme.primaryBtn}`}
              >
                <Calendar className="h-4 w-4" /> Reserve Your Appointment
              </a>
              <button
                onClick={() => setChatOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-stone-900 hover:bg-stone-100 cursor-pointer"
              >
                <Sparkles className={`h-4 w-4 ${theme.accentText}`} /> Try AI Receptionist
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-stone-500">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-stone-700" /> {client.insuranceNote}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-stone-700" /> {client.hours}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className={`rounded-3xl bg-gradient-to-br p-7 text-white shadow-2xl ${theme.heroGradient}`}>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                  Same-Week Availability
                </span>
                <span className="text-xs text-white/75">{client.city}</span>
              </div>

              <h2 className="mt-5 text-2xl font-bold tracking-tight">
                Instant Patient Triage & Slot Hold
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                No phone hold music. Tell our concierge what you need and lock a callback or appointment time immediately.
              </p>

              <div className="mt-6 space-y-2.5">
                {client.services.slice(0, 3).map((service) => (
                  <div
                    key={service.name}
                    className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm backdrop-blur-sm"
                  >
                    <span className="font-medium">{service.name}</span>
                    <span className="text-xs font-semibold text-white/85">{service.price}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setChatOpen(true)}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-bold text-stone-950 transition hover:bg-stone-100 cursor-pointer"
              >
                Chat & Book in 30 Seconds <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="treatments" className="border-y border-stone-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className={`text-xs font-bold uppercase tracking-widest ${theme.accentText}`}>
              Specialized Care
            </p>
            <h2 className="font-serif-display mt-2 text-3xl text-stone-950 sm:text-4xl">
              Treatments tailored around comfort and clear pricing.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {client.services.map((service) => (
              <div
                key={service.name}
                className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-50/70 p-6 transition hover:border-stone-300 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
                    <span>{service.duration}</span>
                    <span className={theme.accentText}>{service.price}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-stone-900">{service.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{service.description}</p>
                </div>
                <a
                  href="#book"
                  onClick={() => setFormData((f) => ({ ...f, service: service.name }))}
                  className={`mt-5 inline-flex items-center gap-1 text-xs font-bold ${theme.accentText}`}
                >
                  Request this treatment <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={`text-xs font-bold uppercase tracking-widest ${theme.accentText}`}>
              Patient Stories
            </p>
            <h2 className="font-serif-display mt-2 text-3xl text-stone-950 sm:text-4xl">
              {client.reviewCount
                ? `Trusted by ${client.reviewCount}+ neighbors in ${client.city}.`
                : `Trusted by patients across ${client.city}.`}
            </h2>
          </div>
          {client.rating && (
            <div className="text-sm font-semibold text-stone-700">
              Average Rating: {client.rating} / 5.0 ★
            </div>
          )}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {client.testimonials.map((t) => (
            <div key={t.author} className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-1 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-stone-700">"{t.quote}"</p>
              <div className="mt-5 border-t border-stone-100 pt-3 text-xs">
                <span className="font-bold text-stone-900">{t.author}</span>
                <span className="text-stone-400"> · {t.treatment}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="book" className="border-t border-stone-200 bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className={`text-xs font-bold uppercase tracking-widest ${theme.accentText}`}>
              Fast Scheduling
            </p>
            <h2 className="font-serif-display mt-2 text-3xl text-stone-950 sm:text-4xl">
              Request your visit in under 30 seconds.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Submit your preferred time and our front desk receives an immediate notification to confirm your slot.
            </p>
            <div className="mt-6 space-y-3 text-sm text-stone-700">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-stone-500" />
                <span>{client.address}</span>
              </p>
              {client.phone && (
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-stone-500" />
                  <span>{client.phone}</span>
                </p>
              )}
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-stone-500" />
                <span>{client.hours}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-stone-200 bg-stone-50 p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className={`mx-auto h-12 w-12 ${theme.accentText}`} />
                  <h3 className="mt-4 text-xl font-bold text-stone-900">Request Received</h3>
                  <p className="mt-2 text-sm text-stone-600">
                    Thank you, {formData.name}. {client.shortName} will confirm your{' '}
                    <strong>{formData.service}</strong> visit at <strong>{formData.phone}</strong>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-5 text-xs font-semibold text-stone-600 underline cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookSubmit} className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-stone-700">Full Name</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Morgan"
                      className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-stone-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-stone-700">Phone Number</label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(555) 234-5678"
                      className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-stone-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-stone-700">Treatment Interest</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-stone-500"
                    >
                      {client.services.map((s) => (
                        <option key={s.name} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-stone-700">Preferred Window</label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-stone-500"
                    >
                      <option>Morning (9 AM – 12 PM)</option>
                      <option>Afternoon (12 PM – 4 PM)</option>
                      <option>Late Afternoon (4 PM – 6 PM)</option>
                      <option>First Available / Urgent</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className={`mt-2 w-full rounded-xl py-3.5 text-sm font-bold transition cursor-pointer ${theme.primaryBtn}`}
                    >
                      Request Appointment
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-200 bg-stone-100 py-8 text-xs text-stone-500">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <p>© {new Date().getFullYear()} {client.name} · {client.city}</p>
          {isPreview && (
            <p>
              Interactive prototype by {studio.founder} ({studio.credential})
            </p>
          )}
        </div>
      </footer>

      <AiConcierge
        client={client}
        slug={slug}
        theme={theme}
        isOpen={chatOpen}
        onToggle={setChatOpen}
        isPreview={isPreview}
      />
    </div>
  );
}
