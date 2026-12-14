import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { BUSINESS_INFO, IMAGES, SERVICES, buildWhatsAppUrl } from '../data/business';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070809] text-zinc-300 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <img
                src={IMAGES.logo}
                alt={`${BUSINESS_INFO.name} logo`}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-lg object-cover border border-white/15 shrink-0"
              />
              <p className="font-display text-lg font-bold text-white">
                {BUSINESS_INFO.name}
              </p>
            </div>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-xs">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="mt-4 text-xs text-zinc-500">
              Mobile automotive diagnostics, call-outs, and on-site repairs in
              Kwa-Guqa, eMalahleni.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-[#E87A1E] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#E87A1E] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#E87A1E] transition-colors">
                  Services &amp; Pricing
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#E87A1E] transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-[#E87A1E] transition-colors">
                  Our Work
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#E87A1E] transition-colors">
                  Contact &amp; Location
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="block hover:text-[#E87A1E] transition-colors"
                  >
                    <span className="block text-zinc-200">{service.title}</span>
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">
                      {service.price} {service.unit}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#E87A1E] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-zinc-300 leading-relaxed">
                  {BUSINESS_INFO.address}
                </span>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-zinc-200 hover:text-[#E87A1E] transition-colors font-mono tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#E87A1E] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    'Hello The German Mechanic, I would like to book a service.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-zinc-200 hover:text-[#E87A1E] transition-colors font-mono tabular-nums"
                >
                  <MessageCircle
                    className="w-4 h-4 text-[#E87A1E] shrink-0"
                    aria-hidden="true"
                  />
                  <span>WhatsApp: {BUSINESS_INFO.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-zinc-200 hover:text-[#E87A1E] transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-[#E87A1E] shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                  <span>Facebook Page</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Kwa-Guqa, eMalahleni, South Africa</p>
        </div>
      </div>
    </footer>
  );
}
