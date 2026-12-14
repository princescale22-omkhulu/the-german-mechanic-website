import { WHY_CHOOSE_US } from '../data/business';

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="bg-[#F4F4F2] text-[#111315] py-20 sm:py-28 border-b border-zinc-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#C25E0A] mb-3">
              Why Choose Us?
            </p>
            <h2 className="font-display font-bold tracking-tight text-[#111315] text-3xl sm:text-4xl leading-[1.12] [text-wrap:balance]">
              Reliable diagnostics and repairs built around your schedule.
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-base text-zinc-600 leading-relaxed max-w-xl">
              From diagnostic fault scanning to on-site mechanical repairs, every
              visit is handled with precision and transparent communication.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-zinc-300">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.number}
              className="p-8 sm:p-10 border-r border-b border-zinc-300 bg-[#F4F4F2] hover:bg-white transition-colors duration-200"
            >
              <span className="font-mono text-sm font-semibold text-[#C25E0A] tabular-nums">
                {item.number}
              </span>
              <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold text-[#111315]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-zinc-700 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
