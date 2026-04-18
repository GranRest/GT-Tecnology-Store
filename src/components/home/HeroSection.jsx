import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { homeHeroSlides } from "../../data/categories";

const AUTO_PLAY_MS = 5500;

function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % homeHeroSlides.length);
    }, AUTO_PLAY_MS);

    return () => {
      window.clearInterval(timerId);
    };
  }, [isPaused]);

  function showPreviousSlide() {
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? homeHeroSlides.length - 1 : currentIndex - 1,
    );
  }

  function showNextSlide() {
    setActiveIndex((currentIndex) => (currentIndex + 1) % homeHeroSlides.length);
  }

  return (
    <section className="shell-container">
      <div
        className="relative overflow-hidden rounded-[2.4rem] border border-white/10 bg-slate-950/60 shadow-glow backdrop-blur-xl"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {homeHeroSlides.map((slide) => (
            <Link key={slide.id} to={slide.to} className="group min-w-full">
              <article
                className={`relative isolate overflow-hidden bg-gradient-to-r ${slide.surfaceClass}`}
              >
                <div className={`absolute inset-0 opacity-100 ${slide.glowClass}`} />
                <div className="absolute inset-y-0 right-[12%] hidden w-40 rounded-full bg-white/10 blur-3xl md:block" />

                <div className="relative grid min-h-[270px] items-center gap-6 px-6 py-6 sm:px-8 md:min-h-[320px] md:grid-cols-[1.05fr_0.95fr] md:px-10">
                  <div className="max-w-2xl">
                    <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-100">
                      {slide.eyebrow}
                    </span>

                    <h1 className="mt-4 max-w-xl font-display text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[2.8rem]">
                      {slide.title}
                    </h1>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-slate-200 sm:text-base">
                      {slide.description}
                    </p>

                    <div className="mt-6 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition duration-300 group-hover:bg-white/15">
                      {slide.cta}
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </div>
                  </div>

                  <div className="relative hidden h-full items-center justify-end md:flex">
                    <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-l from-white/10 via-transparent to-transparent" />
                    <div className="relative flex w-full justify-end">
                      <div className="absolute right-10 top-6 h-24 w-24 rounded-full bg-white/10 blur-3xl" />
                      <img
                        src={slide.image}
                        alt={slide.imageAlt}
                        className="relative h-52 w-full max-w-[320px] rounded-[2rem] border border-white/10 object-cover shadow-2xl shadow-slate-950/40 lg:h-60"
                      />
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between px-3 sm:px-4">
          <button
            type="button"
            onClick={showPreviousSlide}
            className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-slate-950/55 text-white backdrop-blur transition hover:bg-slate-900/80"
            aria-label="Slide anterior"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={showNextSlide}
            className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-slate-950/55 text-white backdrop-blur transition hover:bg-slate-900/80"
            aria-label="Siguiente slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 px-6">
          {homeHeroSlides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition ${
                activeIndex === index
                  ? "w-8 bg-white"
                  : "w-2.5 bg-white/35 hover:bg-white/60"
              }`}
              aria-label={`Ir al slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
