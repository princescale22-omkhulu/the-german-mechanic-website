import { WORK_VIDEOS } from '../data/business';

export function WorkShowcase() {
  return (
    <section
      id="work"
      className="bg-[#111315] text-zinc-100 py-20 sm:py-28 border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#E87A1E] mb-3">
              Our Work in Action
            </p>
            <h2 className="font-display font-bold tracking-tight text-white text-3xl sm:text-4xl leading-[1.12] [text-wrap:balance]">
              Real roadside call-outs and mechanical repairs in eMalahleni.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-zinc-300 leading-relaxed">
              Watch short clips from our mobile roadside assistance, engine
              hoisting, and workshop servicing.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORK_VIDEOS.map((video) => (
            <article
              key={video.id}
              className="flex flex-col bg-[#171A1E] border border-white/10 rounded-lg overflow-hidden"
            >
              <div className="h-[340px] w-full bg-[#070809] border-b border-white/10 flex items-center justify-center">
                <video
                  src={video.src}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={video.title}
                  className="w-full h-full object-contain"
                >
                  Your browser does not support video playback.
                </video>
              </div>
              <div className="p-5">
                <h3 className="font-display text-base font-bold text-white">
                  {video.title}
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                  {video.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
