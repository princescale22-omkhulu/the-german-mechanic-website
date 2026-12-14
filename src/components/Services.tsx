import { MessageCircle, ArrowUpRight, MapPin, Check } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/business';
import { ImageWithFallback } from './ImageWithFallback';

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const diagnostics = SERVICES[0];
  const mobileCallout = SERVICES[1];
  const onsiteRepairs = SERVICES[2];

  return (
    <section
      id="services"
      className="bg-[#111315] text-zinc-100 py-20 sm:py-28 border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#E87A1E] mb-3">
            Our Services &amp; Pricing
          </p>
          <h2 className="font-display font-bold tracking-tight text-white text-3xl sm:text-4xl leading-[1.12] [text-wrap:balance]">
            Clear, upfront pricing for mobile diagnostics and repairs.
          </h2>
          <p className="mt-4 text-base text-zinc-300 leading-relaxed">
            Book the service you need directly on WhatsApp or request a call-out
            using our booking form below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {[diagnostics, onsiteRepairs].map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between bg-[#171A1E] border border-white/10 rounded-lg overflow-hidden transition-colors duration-200 hover:border-[#E87A1E]/50"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0B0C0E] border-b border-white/10">
                  <ImageWithFallback
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    fallbackLabel={service.title}
                  />
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs font-medium text-[#E87A1E]">
                      {service.number}
                    </span>
                    <div className="text-right">
                      <span className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                        {service.price}
                      </span>
                      <span className="ml-1.5 text-xs text-zinc-400">
                        {service.unit}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <Check
                          className="w-4 h-4 text-[#E87A1E] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B0C0E] bg-[#E87A1E] hover:bg-[#F58C33] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Book on WhatsApp</span>
                </a>

                <a
                  href="#contact"
                  onClick={() => onSelectService(service.id)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-zinc-200 hover:text-white border border-white/15 hover:border-white/35 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A1E]"
                >
                  <span>Use Contact Form</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <article className="mt-8 bg-[#171A1E] border border-white/10 rounded-lg overflow-hidden transition-colors duration-200 hover:border-[#E87A1E]/50">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto bg-[#0B0C0E] border-b lg:border-b-0 lg:border-r border-white/10">
              <ImageWithFallback
                src={mobileCallout.imageSrc}
                alt={mobileCallout.imageAlt}
                className="w-full h-full object-cover"
                fallbackLabel={mobileCallout.title}
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs font-medium text-[#E87A1E]">
                      {mobileCallout.number}
                    </span>
                    <span className="text-xs text-zinc-500">·</span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-zinc-300">
                      <MapPin
                        className="w-3.5 h-3.5 text-[#E87A1E]"
                        aria-hidden="true"
                      />
                      Kwa-Guqa &amp; Surrounding eMalahleni Areas
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                      {mobileCallout.price}
                    </span>
                    <span className="ml-1.5 text-xs text-zinc-400">
                      {mobileCallout.unit}
                    </span>
                  </div>
                </div>

                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-white">
                  {mobileCallout.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {mobileCallout.summary}
                </p>

                <ul className="mt-5 space-y-2.5 pt-5 border-t border-white/10">
                  {mobileCallout.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <Check
                        className="w-4 h-4 text-[#E87A1E] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(mobileCallout.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B0C0E] bg-[#E87A1E] hover:bg-[#F58C33] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Book Call-Out on WhatsApp</span>
                </a>

                <a
                  href="#contact"
                  onClick={() => onSelectService(mobileCallout.id)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-zinc-200 hover:text-white border border-white/15 hover:border-white/35 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A1E]"
                >
                  <span>Use Contact Form</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
