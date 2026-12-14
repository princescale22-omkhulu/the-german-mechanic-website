import { FormEvent, useEffect, useState } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  AlertCircle,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO, IMAGES, SERVICES, buildWhatsAppUrl } from '../data/business';
import { WorkshopMap } from './WorkshopMap';

interface ContactSectionProps {
  selectedServiceId: string;
}

interface FormValues {
  fullName: string;
  phone: string;
  service: string;
  vehicle: string;
  location: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  location?: string;
  message?: string;
}

const SERVICE_OPTIONS = [
  {
    id: 'diagnostics',
    label: 'Vehicle Diagnostics & Service Reset — R450 per car',
  },
  {
    id: 'mobile-callout',
    label: 'Mobile Call-Out Service — R450 within the local service area',
  },
  {
    id: 'onsite-repairs',
    label: 'On-Site Repairs — R400 per hour',
  },
  {
    id: 'general',
    label: 'General Enquiry',
  },
] as const;

export function ContactSection({ selectedServiceId }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    service: SERVICE_OPTIONS[1].label,
    vehicle: '',
    location: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBooking, setSubmittedBooking] = useState<FormValues | null>(
    null
  );

  useEffect(() => {
    const matched = SERVICE_OPTIONS.find((opt) => opt.id === selectedServiceId);
    if (matched) {
      setValues((prev) => ({ ...prev, service: matched.label }));
    }
  }, [selectedServiceId]);

  function validate(form: FormValues): FormErrors {
    const nextErrors: FormErrors = {};
    const trimmedName = form.fullName.trim();
    const digitsOnly = form.phone.replace(/\D/g, '');
    const trimmedLocation = form.location.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone =
        'Please enter a valid contact number (for example, 071 482 1608).';
    }

    if (trimmedLocation.length < 2) {
      nextErrors.location =
        'Please enter your area or street in Kwa-Guqa / eMalahleni.';
    }

    if (trimmedMessage.length < 10) {
      nextErrors.message =
        'Please describe the vehicle issue or service needed (at least 10 characters).';
    }

    return nextErrors;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedBooking({ ...values });
  }

  function buildBookingWhatsAppLink(booking: FormValues): string {
    const lines = [
      'Hello The German Mechanic, I would like to book a service:',
      `Name: ${booking.fullName.trim()}`,
      `Phone: ${booking.phone.trim()}`,
      `Service: ${booking.service}`,
      booking.vehicle.trim() ? `Vehicle: ${booking.vehicle.trim()}` : null,
      `Location: ${booking.location.trim()}`,
      `Details: ${booking.message.trim()}`,
    ].filter(Boolean);

    return buildWhatsAppUrl(lines.join('\n'));
  }

  const directWhatsAppHref = buildWhatsAppUrl(
    'Hello The German Mechanic, I would like to book a mobile call-out or diagnostic service.'
  );

  return (
    <section
      id="contact"
      className="bg-[#0B0C0E] text-zinc-100 py-20 sm:py-28"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#E87A1E] mb-3">
            Contact &amp; Location
          </p>
          <h2 className="font-display font-bold tracking-tight text-white text-3xl sm:text-4xl leading-[1.12] [text-wrap:balance]">
            Book a call-out or reach us directly.
          </h2>
          <p className="mt-4 text-base text-zinc-300 leading-relaxed">
            Call us, message on WhatsApp, or complete the form below with your
            vehicle details and location in eMalahleni.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 bg-[#13161A] border border-white/10 rounded-lg p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <img
                src={IMAGES.logo}
                alt={`${BUSINESS_INFO.name} logo`}
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-lg object-cover border border-white/15 shrink-0"
              />
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  {BUSINESS_INFO.name}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  {BUSINESS_INFO.tagline}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5 border-t border-white/10 pt-6">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-[#E87A1E] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-zinc-400">Address</p>
                  <p className="mt-1 text-sm text-zinc-100 leading-relaxed">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="w-5 h-5 text-[#E87A1E] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-zinc-400">
                    Phone Number
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-1 inline-block font-mono text-base font-semibold text-white hover:text-[#E87A1E] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-[#E87A1E] shrink-0 mt-0.5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
                <div>
                  <p className="text-xs font-medium text-zinc-400">Facebook</p>
                  <a
                    href={BUSINESS_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-medium text-white hover:text-[#E87A1E] transition-colors"
                  >
                    Follow The German Mechanic on Facebook
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/20 hover:border-[#E87A1E]/60 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A1E]"
              >
                <Phone className="w-4 h-4 text-[#E87A1E]" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={directWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0B0C0E] bg-[#E87A1E] hover:bg-[#F58C33] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Booking</span>
              </a>
            </div>

            <WorkshopMap />
          </div>

          <div className="lg:col-span-7 bg-[#13161A] border border-white/10 rounded-lg p-6 sm:p-8 lg:p-10">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Request a Mobile Call-Out or Repair
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              All fields marked with * are required.
            </p>

            {submittedBooking ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 p-6 rounded-lg bg-[#0B0C0E] border border-emerald-500/40"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display text-lg font-bold text-white">
                      Booking details prepared
                    </h4>
                    <p className="mt-1 text-sm text-zinc-300 leading-relaxed">
                      Thank you, {submittedBooking.fullName}. Send your
                      validated request directly to our WhatsApp dispatch line or
                      call us on{' '}
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-mono text-[#E87A1E] underline"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>
                </div>

                <dl className="mt-5 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-zinc-400">Service</dt>
                    <dd className="mt-0.5 font-medium text-white">
                      {submittedBooking.service}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-400">Phone</dt>
                    <dd className="mt-0.5 font-mono text-white tabular-nums">
                      {submittedBooking.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-400">Location</dt>
                    <dd className="mt-0.5 text-white">
                      {submittedBooking.location}
                    </dd>
                  </div>
                  {submittedBooking.vehicle.trim() && (
                    <div>
                      <dt className="text-xs text-zinc-400">Vehicle</dt>
                      <dd className="mt-0.5 text-white">
                        {submittedBooking.vehicle}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={buildBookingWhatsAppLink(submittedBooking)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B0C0E] bg-[#E87A1E] hover:bg-[#F58C33] rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp ({BUSINESS_INFO.whatsappDisplay})</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedBooking(null)}
                    className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-zinc-300 hover:text-white border border-white/15 hover:border-white/30 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-medium text-zinc-200 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.fullName}
                      onChange={(e) => {
                        setValues({ ...values, fullName: e.target.value });
                        if (errors.fullName) {
                          setErrors({ ...errors, fullName: undefined });
                        }
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? 'fullName-error' : undefined
                      }
                      placeholder="e.g. Thabo Mokoena"
                      className={`w-full px-3.5 py-2.5 rounded-md bg-[#0B0C0E] text-white placeholder:text-zinc-500 border ${
                        errors.fullName
                          ? 'border-red-500'
                          : 'border-white/15 focus:border-[#E87A1E]'
                      } focus:outline-none transition-colors text-sm`}
                    />
                    {errors.fullName && (
                      <p
                        id="fullName-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-zinc-200 mb-1.5"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={values.phone}
                      onChange={(e) => {
                        setValues({ ...values, phone: e.target.value });
                        if (errors.phone) {
                          setErrors({ ...errors, phone: undefined });
                        }
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      placeholder="e.g. 071 482 1608"
                      className={`w-full px-3.5 py-2.5 rounded-md bg-[#0B0C0E] text-white placeholder:text-zinc-500 border font-mono ${
                        errors.phone
                          ? 'border-red-500'
                          : 'border-white/15 focus:border-[#E87A1E]'
                      } focus:outline-none transition-colors text-sm`}
                    />
                    {errors.phone && (
                      <p
                        id="phone-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-medium text-zinc-200 mb-1.5"
                  >
                    Service Required *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={values.service}
                    onChange={(e) =>
                      setValues({ ...values, service: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#0B0C0E] text-white border border-white/15 focus:border-[#E87A1E] focus:outline-none transition-colors text-sm"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option.id} value={option.label}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="vehicle"
                      className="block text-sm font-medium text-zinc-200 mb-1.5"
                    >
                      Vehicle Make &amp; Model
                    </label>
                    <input
                      id="vehicle"
                      name="vehicle"
                      type="text"
                      value={values.vehicle}
                      onChange={(e) =>
                        setValues({ ...values, vehicle: e.target.value })
                      }
                      placeholder="e.g. Volkswagen Polo / BMW 3 Series"
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#0B0C0E] text-white placeholder:text-zinc-500 border border-white/15 focus:border-[#E87A1E] focus:outline-none transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="location"
                      className="block text-sm font-medium text-zinc-200 mb-1.5"
                    >
                      Suburb / Location in eMalahleni *
                    </label>
                    <input
                      id="location"
                      name="location"
                      type="text"
                      required
                      value={values.location}
                      onChange={(e) => {
                        setValues({ ...values, location: e.target.value });
                        if (errors.location) {
                          setErrors({ ...errors, location: undefined });
                        }
                      }}
                      aria-invalid={Boolean(errors.location)}
                      aria-describedby={
                        errors.location ? 'location-error' : undefined
                      }
                      placeholder="e.g. Kwa-Guqa EXT 9481"
                      className={`w-full px-3.5 py-2.5 rounded-md bg-[#0B0C0E] text-white placeholder:text-zinc-500 border ${
                        errors.location
                          ? 'border-red-500'
                          : 'border-white/15 focus:border-[#E87A1E]'
                      } focus:outline-none transition-colors text-sm`}
                    />
                    {errors.location && (
                      <p
                        id="location-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.location}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-zinc-200 mb-1.5"
                  >
                    Vehicle Issue or Booking Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => {
                      setValues({ ...values, message: e.target.value });
                      if (errors.message) {
                        setErrors({ ...errors, message: undefined });
                      }
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'message-error' : undefined
                    }
                    placeholder="Describe the warning lights, symptoms, or maintenance needed..."
                    className={`w-full px-3.5 py-2.5 rounded-md bg-[#0B0C0E] text-white placeholder:text-zinc-500 border ${
                      errors.message
                        ? 'border-red-500'
                        : 'border-white/15 focus:border-[#E87A1E]'
                    } focus:outline-none transition-colors text-sm resize-y`}
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B0C0E] bg-[#E87A1E] hover:bg-[#F58C33] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Submit Booking Request</span>
                  </button>

                  <p className="text-xs text-zinc-400">
                    Rates: {SERVICES[0].price} diagnostics ·{' '}
                    {SERVICES[1].price} call-out · {SERVICES[2].price}/hr repairs
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
