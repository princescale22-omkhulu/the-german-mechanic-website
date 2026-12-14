import { BUSINESS_INFO, IMAGES } from '../data/business';
import { ImageWithFallback } from './ImageWithFallback';

export function About() {
  return (
    <section
      id="about"
      className="bg-[#F4F4F2] text-[#111315] py-20 sm:py-28 border-b border-zinc-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative overflow-hidden rounded-lg border border-zinc-300 bg-[#131519] aspect-[4/3] lg:aspect-auto lg:h-full">
              <ImageWithFallback
                src={IMAGES.about}
                alt="The German Mechanic technicians in branded workwear inspecting an engine bay"
                className="w-full h-full object-cover object-center"
                fallbackLabel="The German Mechanic (Pty) Ltd — Kwa-Guqa, eMalahleni"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#C25E0A] mb-3">
              About Us
            </p>

            <h2 className="font-display font-bold tracking-tight text-[#111315] text-3xl sm:text-4xl leading-[1.12] [text-wrap:balance]">
              {BUSINESS_INFO.tagline}
            </h2>

            <div className="mt-6 space-y-4 text-base text-zinc-700 leading-relaxed max-w-2xl">
              <p>
                <strong className="font-semibold text-[#111315]">
                  {BUSINESS_INFO.name}
                </strong>{' '}
                is a dedicated local automotive repair business serving drivers in
                Kwa-Guqa and surrounding areas across eMalahleni, South Africa.
              </p>
              <p>
                Instead of leaving your vehicle stranded or disrupting your day to
                visit a workshop, we bring professional diagnostics and mechanical
                care straight to your doorstep. Whether you need an electronic
                vehicle fault scan, a service interval reset, a mobile call-out,
                or practical on-site repairs, we focus on accurate fault-finding
                and dependable workmanship.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-zinc-300 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-medium text-zinc-500">
                  Local Coverage
                </p>
                <p className="mt-1.5 text-base font-semibold text-[#111315]">
                  Kwa-Guqa &amp; Surrounding eMalahleni Areas
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-500">
                  Registered Address
                </p>
                <p className="mt-1.5 text-base font-semibold text-[#111315]">
                  {BUSINESS_INFO.address}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
