import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export default function StepsSection({ steps, onBookClick }) {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 55%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const activeStep = steps[activeIndex] || steps[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? steps.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === steps.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="steps" ref={containerRef} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium uppercase tracking-widest text-cyan-300">
              Прозрачный маршрут
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
              3 шага до{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                новой улыбки
              </span>
            </h2>
          </div>

          {/* Slider navigation controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Предыдущий шаг"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#111115] text-zinc-300 transition hover:border-cyan-400/50 hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Следующий шаг"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#111115] text-zinc-300 transition hover:border-cyan-400/50 hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scroll-driven horizontal progress line */}
        <div className="mt-12">
          <div className="relative mb-8 h-1 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              style={{ scaleX: smoothProgress, transformOrigin: 'left' }}
              className="h-full w-full bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 shadow-[0_0_20px_rgba(6,182,212,0.75)]"
            />
          </div>

          {/* Interactive Step Tabs */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {steps.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                    isActive
                      ? 'border-cyan-400/50 bg-[#111115] shadow-[0_0_30px_rgba(6,182,212,0.12)]'
                      : 'border-white/10 bg-[#111115]/60 hover:border-white/20 hover:bg-[#111115]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeStepGlow"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="pointer-events-none absolute inset-0 rounded-2xl border border-cyan-400/60 bg-gradient-to-br from-cyan-500/10 to-emerald-500/5"
                    />
                  )}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-display text-2xl font-bold ${
                          isActive ? 'text-cyan-400' : 'text-zinc-500'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-zinc-400">
                        {step.duration}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-white">
                      {step.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Detailed Interactive Panel */}
          <div className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-[#111115] p-6 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.number}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-400">
                    <span>Этап {activeStep.number}</span>
                    <span className="text-zinc-600">•</span>
                    <span className="text-zinc-400">{activeStep.duration}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                    {activeStep.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
                    {activeStep.description}
                  </p>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => onBookClick(activeStep.title)}
                      className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-5 py-3 text-sm font-medium text-cyan-300 transition hover:bg-cyan-500/20 hover:text-white cursor-pointer"
                    >
                      Записаться на этот этап
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-white/10 bg-[#09090B]/80 p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                      Что вы получаете на этапе
                    </p>
                    <ul className="mt-4 space-y-3.5">
                      {activeStep.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-zinc-200">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
