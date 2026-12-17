import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  Cpu,
  CreditCard,
  Crosshair,
  FileCheck2,
  Gem,
  HeartHandshake,
  MapPin,
  Menu,
  MessageCircle,
  Microscope,
  PhoneCall,
  Scan,
  ScanFace,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserRound,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, getRuntimeConfig } from './config';
import Preloader from './components/Preloader';
import SpotlightCard from './components/SpotlightCard';
import MagneticButton from './components/MagneticButton';
import AnimatedCounter from './components/AnimatedCounter';
import StepsSection from './components/StepsSection';
import BookingModal from './components/BookingModal';

const ICON_MAP = {
  Crosshair,
  Gem,
  ScanFace,
  Microscope,
  ScanLine,
  Sparkles,
  CreditCard,
  ShieldCheck,
  Cpu,
  FileCheck2,
  Scan,
  HeartHandshake,
};

function renderIcon(name, className = 'h-5 w-5') {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon className={className} />;
}

export default function App() {
  const config = useMemo(() => getRuntimeConfig(), []);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHeroDir, setActiveHeroDir] = useState(
    config.hero.quickDirections[0]?.id || 'implant'
  );
  const [activeCategory, setActiveCategory] = useState('Все');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState('');

  useEffect(() => {
    document.title = `${config.clinic.name} — Цифровая стоматология в ${config.clinic.city}`;
  }, [config.clinic.name, config.clinic.city]);

  const openBooking = (serviceTitle = '') => {
    setModalService(serviceTitle);
    setModalOpen(true);
    setMobileMenuOpen(false);
  };

  const categories = useMemo(() => {
    const unique = Array.from(new Set(config.services.map((s) => s.category)));
    return ['Все', ...unique];
  }, [config.services]);

  const filteredServices = useMemo(() => {
    if (activeCategory === 'Все') return config.services;
    return config.services.filter((s) => s.category === activeCategory);
  }, [config.services, activeCategory]);

  const currentHeroDir =
    config.hero.quickDirections.find((d) => d.id === activeHeroDir) ||
    config.hero.quickDirections[0];

  const directWhatsAppUrl = buildWhatsAppUrl(
    config.clinic.whatsappNumber,
    config.clinic.whatsappDefaultMessage
  );

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#09090B] text-white">
      {/* 0.6s Studio Preloader */}
      <Preloader clinicName={config.clinic.name} />

      {/* Subtle ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-cyan-500/[0.08] blur-[140px]" />
        <div className="absolute top-[38%] -right-40 h-[420px] w-[420px] rounded-full bg-emerald-500/[0.06] blur-[130px]" />
      </div>

      {/* ================= 1. FLOATING GLASS HEADER ================= */}
      <header className="fixed inset-x-0 top-4 z-40 px-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-[#111115]/75 px-4 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6">
          {/* Logo / Clinic name */}
          <a href="#" className="flex items-center gap-3 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 text-cyan-300">
              <Stethoscope className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="truncate font-display text-sm font-bold tracking-tight text-white sm:text-base">
                {config.clinic.name}
              </div>
              <div className="hidden text-[10px] uppercase tracking-[0.2em] text-zinc-400 sm:block">
                {config.clinic.shortTag}
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex">
            {config.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => openBooking()}
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 shadow-[0_0_20px_rgba(6,182,212,0.3)] transition hover:brightness-110 sm:px-5 sm:py-2.5 sm:text-sm cursor-pointer"
            >
              Записаться
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Открыть меню"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-[#111115]/95 p-4 backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-2">
                {config.navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-2 border-t border-white/10 pt-3 text-xs text-zinc-400">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    <span>{config.clinic.address}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10">
        {/* ================= 2. HERO SECTION ================= */}
        <section className="relative bg-tech-grid pt-32 pb-20 sm:pt-40 sm:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: Headline & Actions */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7"
              >
                {/* Live status badge */}
                <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  {config.clinic.statusBadge}
                </div>

                <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] text-white sm:text-6xl lg:text-[4.25rem]">
                  {config.hero.headlineStart}{' '}
                  <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                    {config.hero.headlineAccent}
                  </span>{' '}
                  {config.hero.headlineEnd}
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                  {config.hero.description}
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <MagneticButton
                    onClick={() => openBooking()}
                    className="shimmer-effect rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-7 py-4 text-sm font-semibold text-zinc-950 shadow-[0_0_35px_rgba(6,182,212,0.35)] transition hover:brightness-110 sm:text-base cursor-pointer"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      {config.hero.primaryCta}
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </MagneticButton>

                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-[#111115]/80 px-6 py-4 text-sm font-medium text-white transition hover:border-cyan-400/50 hover:bg-white/5 sm:text-base"
                  >
                    {config.hero.secondaryCta}
                  </a>
                </div>

                {/* Clinic quick metadata */}
                <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-400 sm:text-sm">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-cyan-400" />
                    {config.clinic.address}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4 text-emerald-400" />
                    {config.clinic.schedule}
                  </span>
                </div>
              </motion.div>

              {/* Right Column: Interactive Glass Business Card */}
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5"
              >
                <div className="relative rounded-3xl border border-white/15 bg-[#111115]/85 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.65)] backdrop-blur-2xl sm:p-7">
                  {/* Top subtle neon edge */}
                  <div className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-400">
                        {config.clinic.name}
                      </p>
                      <h2 className="mt-1 font-display text-lg font-semibold text-white">
                        {config.hero.cardTitle}
                      </h2>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-emerald-400">
                      <Cpu className="h-5 w-5" />
                    </div>
                  </div>

                  <p className="mt-2 text-xs text-zinc-400">
                    {config.hero.cardSubtitle}
                  </p>

                  {/* Interactive Direction Tabs with layoutId */}
                  <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-[#09090B]/90 p-1.5">
                    {config.hero.quickDirections.map((dir) => {
                      const isSelected = dir.id === activeHeroDir;
                      return (
                        <button
                          key={dir.id}
                          type="button"
                          onClick={() => setActiveHeroDir(dir.id)}
                          className={`relative rounded-xl px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                            isSelected ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="heroDirectionTab"
                              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                              className="absolute inset-0 rounded-xl border border-cyan-400/40 bg-gradient-to-r from-cyan-500/20 to-emerald-500/15"
                            />
                          )}
                          <span className="relative z-10">{dir.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Direction Detail Preview */}
                  <div className="mt-5 min-h-[156px] rounded-2xl border border-white/10 bg-[#09090B]/70 p-4">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentHeroDir.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-base font-semibold text-white">
                            {currentHeroDir.label}
                          </span>
                          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300">
                            {currentHeroDir.tag}
                          </span>
                        </div>
                        <p className="mt-2.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                          {currentHeroDir.summary}
                        </p>
                        <div className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                          <Sparkles className="h-3.5 w-3.5" />
                          {currentHeroDir.benefit}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Quick WhatsApp Action inside Card */}
                  <div className="mt-5 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => openBooking(currentHeroDir.label)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/15 px-4 py-3 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25 hover:text-white cursor-pointer"
                    >
                      Записаться: {currentHeroDir.label}
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Написать в WhatsApp"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-300 transition hover:bg-emerald-500/25 hover:text-white"
                    >
                      <MessageCircle className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ================= 3. INFINITE MARQUEE + ANIMATED METRICS ================= */}
        <section className="relative border-y border-white/10 bg-[#111115]/60 py-5 overflow-hidden">
          <div className="animate-marquee flex items-center">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center">
                {config.marqueeItems.map((item, idx) => (
                  <div key={`${dup}-${idx}`} className="flex items-center">
                    <span className="px-6 font-display text-sm font-semibold tracking-[0.18em] text-zinc-200 sm:text-base">
                      {item}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Metrics / Universal Service Facts Grid */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {config.metrics.map((metric) => {
                const rawVal = config.verifiedStats?.[metric.statKey];
                const hasNumericValue =
                  typeof rawVal === 'number' && Number.isFinite(rawVal);

                return (
                  <SpotlightCard key={metric.id} className="h-full">
                    <div className="flex h-full flex-col justify-between p-6">
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-cyan-400">
                          {renderIcon(metric.icon, 'h-5 w-5')}
                        </span>
                        <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                      </div>

                      <div className="mt-6">
                        {hasNumericValue ? (
                          <>
                            <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                              <AnimatedCounter
                                value={rawVal}
                                decimals={metric.decimals || 0}
                                prefix={metric.prefix || ''}
                                suffix={metric.suffix || ''}
                              />
                            </div>
                            <div className="mt-1.5 text-sm font-semibold text-zinc-200">
                              {metric.label}
                            </div>
                            <p className="mt-1 text-xs text-zinc-400">
                              {metric.sublabel}
                            </p>
                          </>
                        ) : (
                          <>
                            <div className="font-display text-xl font-bold text-white">
                              {metric.fallbackTitle}
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                              {metric.fallbackSubtitle}
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= 4. BENTO GRID WITH SPOTLIGHT GLOW ================= */}
        <section id="services" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium uppercase tracking-widest text-cyan-300">
                  Технологии и направления
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
                  Цифровая точность{' '}
                  <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                    в каждом протоколе
                  </span>
                </h2>
              </div>

              {/* Category Filter Tabs with layoutId */}
              <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#111115] p-1.5">
                {categories.map((cat) => {
                  const active = cat === activeCategory;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        active ? 'text-zinc-950' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="serviceFilterPill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bento Grid */}
            <motion.div
              layout
              className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredServices.map((service) => {
                  const isWide = activeCategory === 'Все' && service.featured;
                  return (
                    <motion.div
                      key={service.id}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.28 }}
                      className={isWide ? 'lg:col-span-3' : 'lg:col-span-3 xl:col-span-2'}
                    >
                      <SpotlightCard className="h-full">
                        <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                          <div>
                            <div className="flex items-center justify-between gap-3">
                              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-cyan-500/15 to-emerald-500/10 text-cyan-300">
                                {renderIcon(service.icon, 'h-6 w-6')}
                              </span>
                              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-zinc-300">
                                {service.tag}
                              </span>
                            </div>

                            <div className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
                              {service.category}
                            </div>
                            <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                              {service.title}
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                              {service.description}
                            </p>

                            <div className="mt-5 flex flex-wrap gap-2">
                              {service.highlights.map((hl) => (
                                <span
                                  key={hl}
                                  className="rounded-lg border border-white/10 bg-[#09090B]/80 px-2.5 py-1 text-[11px] text-zinc-300"
                                >
                                  {hl}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                            <button
                              type="button"
                              onClick={() => openBooking(service.title)}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition group-hover:text-cyan-200 cursor-pointer"
                            >
                              Узнать план и стоимость
                              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </button>
                          </div>
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* ================= 5. INTERACTIVE 3 STEPS SECTION ================= */}
        <StepsSection steps={config.steps} onBookClick={openBooking} />

        {/* ================= STANDARDS & TEAM ROLES (ZERO FAKES) ================= */}
        <section id="standards" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium uppercase tracking-widest text-emerald-300">
                Стандарты качества клиники
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
                Безопасность и{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  клинический подход
                </span>
              </h2>
              <p className="mt-4 text-base text-zinc-400">
                Вместо шаблонных обещаний — понятные протоколы стерилизации, прозрачный договор и профильная специализация врачей.
              </p>
            </div>

            {/* 4 Quality Standards */}
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {config.standards.map((item) => (
                <SpotlightCard
                  key={item.title}
                  spotlightColor="rgba(16, 185, 129, 0.14)"
                  borderColor="rgba(16, 185, 129, 0.45)"
                >
                  <div className="p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-300">
                      {renderIcon(item.icon, 'h-5 w-5')}
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>

            {/* Specialist Roles Block (strictly neutral roles, no invented names) */}
            <div className="mt-12 rounded-3xl border border-white/10 bg-[#111115]/80 p-6 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Профильная команда врачей
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Каждое направление ведёт узкопрофильный специалист
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openBooking('Подбор профильного специалиста')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200 cursor-pointer"
                >
                  Подобрать врача на приём
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {config.teamRoles.map((member) => (
                  <div
                    key={member.role}
                    className="rounded-2xl border border-white/10 bg-[#09090B]/85 p-5 transition hover:border-cyan-400/35"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-300">
                      <UserRound className="h-5 w-5 text-cyan-400" />
                    </div>
                    <h4 className="mt-4 font-display text-base font-bold text-white">
                      {member.role}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {member.focus}
                    </p>
                    <p className="mt-3 border-t border-white/10 pt-3 text-[11px] italic text-zinc-500">
                      {member.placeholderNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= 6. INTERACTIVE FAQ + NEON CTA ================= */}
        <section id="faq" className="py-20 sm:py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium uppercase tracking-widest text-cyan-300">
                Частые вопросы
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
                Ответы до первого визита
              </h2>
            </div>

            <div className="mt-10 space-y-3">
              {config.faq.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className={`overflow-hidden rounded-2xl border transition-colors ${
                      isOpen
                        ? 'border-cyan-400/40 bg-[#111115]'
                        : 'border-white/10 bg-[#111115]/60 hover:border-white/20'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                    >
                      <span className="font-display text-base font-semibold text-white sm:text-lg">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-cyan-400 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                        >
                          <div className="border-t border-white/10 px-6 py-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final Neon CTA Block */}
        <section className="pb-24 sm:pb-32">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/30 bg-[#111115] px-6 py-14 text-center shadow-[0_0_90px_rgba(6,182,212,0.16)] sm:px-14 sm:py-20">
              {/* Neon background aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 left-1/2 h-64 w-[32rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/25 via-teal-400/20 to-emerald-500/25 blur-3xl"
              />

              <div className="relative z-10 mx-auto max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
                  {config.ctaBlock.badge}
                </span>

                <h2 className="mt-5 font-display text-3xl font-bold text-white sm:text-5xl">
                  {config.ctaBlock.title}
                </h2>
                <p className="mt-4 text-base text-zinc-400 sm:text-lg">
                  {config.ctaBlock.description}
                </p>

                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <MagneticButton
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shimmer-effect rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-8 py-4 text-sm font-semibold text-zinc-950 shadow-[0_0_35px_rgba(16,185,129,0.4)] transition hover:brightness-110 sm:text-base"
                  >
                    <span className="relative z-10 flex items-center gap-2.5">
                      <MessageCircle className="h-5 w-5" />
                      {config.ctaBlock.whatsappButton}
                    </span>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={() => openBooking()}
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-[#09090B]/80 px-7 py-4 text-sm font-medium text-white transition hover:border-cyan-400/50 hover:bg-white/5 sm:text-base cursor-pointer"
                  >
                    <PhoneCall className="h-4 w-4 text-cyan-400" />
                    {config.ctaBlock.modalButton}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="relative z-10 border-t border-white/10 bg-[#09090B] py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <div className="font-display text-lg font-bold text-white">
              {config.clinic.name}
            </div>
            <div className="mt-2 flex flex-col gap-1.5 text-sm text-zinc-400">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-cyan-400" />
                {config.clinic.address}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-emerald-400" />
                {config.clinic.schedule}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp: {config.clinic.whatsappDisplay}
            </a>
            <div className="flex flex-wrap gap-5 text-xs text-zinc-500">
              {config.navLinks.map((link) => (
                <a key={link.href} href={link.href} className="hover:text-zinc-300">
                  {link.label}
                </a>
              ))}
            </div>
            <p className="text-xs text-zinc-600">
              © {new Date().getFullYear()} {config.clinic.name}. Все права защищены.
            </p>
          </div>
        </div>
      </footer>

      {/* Quick Booking Modal */}
      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialService={modalService}
        config={config}
      />
    </div>
  );
}
