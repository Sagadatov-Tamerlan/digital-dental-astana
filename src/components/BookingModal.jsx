import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, CalendarCheck, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl } from '../config';

export default function BookingModal({
  isOpen,
  onClose,
  initialService = '',
  config,
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState(
    initialService || config.services[0]?.title || 'Консультация и 3D-диагностика'
  );

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const parts = [
      `Здравствуйте! Хочу записаться в ${config.clinic.name}.`,
      `Направление: ${selectedService}.`,
      name.trim() ? `Имя: ${name.trim()}.` : '',
      phone.trim() ? `Телефон: ${phone.trim()}.` : '',
    ].filter(Boolean);

    const url = buildWhatsAppUrl(config.clinic.whatsappNumber, parts.join(' '));
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-white/15 bg-[#111115] p-6 shadow-[0_0_80px_rgba(6,182,212,0.18)] sm:p-8"
          >
            {/* Subtle top accent glow */}
            <div className="pointer-events-none absolute -top-24 left-1/2 h-44 w-72 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />

            <div className="relative flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  <CalendarCheck className="h-3.5 w-3.5" />
                  Быстрая запись
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  Запись в {config.clinic.name}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  Выберите направление — перенаправим в WhatsApp с готовой заявкой.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Закрыть окно"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="relative mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Направление
                </label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/60"
                >
                  <option value="Консультация и 3D-диагностика">
                    Консультация и 3D-диагностика
                  </option>
                  {config.services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Ваше имя
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Как к вам обращаться?"
                  className="w-full rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-400/60"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Номер телефона
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (7__) ___-__-__"
                  className="w-full rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-400/60"
                />
              </div>

              <button
                type="submit"
                className="shimmer-effect relative mt-2 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_28px_rgba(6,182,212,0.35)] transition hover:brightness-110 cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                Отправить заявку в WhatsApp
              </button>

              <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-xs text-zinc-500">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Отвечаем оперативно • {config.clinic.schedule}
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
