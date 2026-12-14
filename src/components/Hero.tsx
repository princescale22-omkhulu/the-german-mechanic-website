import { MessageCircle, ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_INFO, IMAGES, buildWhatsAppUrl } from '../data/business';
import { ImageWithFallback } from './ImageWithFallback';

export function Hero() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Hello The German Mechanic, I would like to enquire about a mobile call-out or vehicle repair.'
  );

  return (
    <section
      id="home"
      className="relative bg-[#0B0C0E] text-white overflow-hidden border-b border-white/10"
    >
      <div className="absolute inset-0">
        <ImageWithFallback
          src={IMAGES.hero}
          alt="Technician working under the hood of a silver BMW at The German Mechanic workshop"
          loading="eager"
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
          fallbackLabel="The German Mechanic (Pty) Ltd — Automotive Workshop & Mobile Diagnostics"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B0C0E]/95 via-[#0B0C0E]/82 to-[#0B0C0E]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-transparent to-[#0B0C0E]/30"
          aria-hidden="true"
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#E87A1E] mb-4">
            {BUSINESS_INFO.name} · {BUSINESS_INFO.shortAddress}
          </p>

          <h1 className="font-display font-extrabold tracking-tight text-white text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] [text-wrap:balance]">
            Keeping You Moving. Wherever You Are.
          </h1>

          <p className="mt-5 text-base sm:text-lg text-zinc-200 leading-relaxed max-w-xl">
            Professional vehicle diagnostics, maintenance and repairs. We bring
            reliable automotive services directly to you.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B0C0E] bg-[#E87A1E] hover:bg-[#F58C33] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Book a Call-Out</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/25 hover:border-[#E87A1E]/70 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A1E]"
            >
              <MessageCircle className="w-4 h-4 text-[#E87A1E]" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
          <div>
            <p className="text-xs text-zinc-400">Service Area</p>
            <p className="mt-1 font-medium text-zinc-100">
              Kwa-Guqa &amp; eMalahleni
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-400">Base Address</p>
            <p className="mt-1 font-medium text-zinc-100">
              EXT 9481, 18 Sthembiso Street
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-400">Direct Call &amp; WhatsApp</p>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="mt-1 inline-flex items-center gap-2 font-mono font-medium text-[#E87A1E] hover:text-[#F58C33] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
