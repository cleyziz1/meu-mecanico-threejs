import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { BRAND_CONTACT, SERVICES } from '../data/siteData';
import { buildWhatsAppBookingUrl } from '../lib/whatsapp';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export function BookingModal({ open, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [car, setCar] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppBookingUrl({ name, car, service, notes });
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-[#1F111B] border border-white/15 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela de agendamento"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#CAB8C4] hover:text-white hover:border-white/40 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <h3
          id="booking-title"
          className="font-display text-2xl font-bold text-[#FBF7FA]"
        >
          Agende pelo WhatsApp
        </h3>
        <p className="mt-2 text-sm text-[#CAB8C4]">
          Preencha rapidinho o que o seu carro precisa. Vamos abrir a conversa
          direto no WhatsApp {BRAND_CONTACT.whatsappDisplay}.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="booking-name"
              className="block text-xs font-medium text-[#FBF7FA] mb-1.5"
            >
              Seu nome
            </label>
            <input
              id="booking-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: Mariana Souza"
              className="w-full rounded-xl border border-white/15 bg-[#140b12] px-4 py-2.5 text-sm text-[#FBF7FA] placeholder:text-[#CAB8C4]/45 focus:border-[#F4156A] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="booking-car"
              className="block text-xs font-medium text-[#FBF7FA] mb-1.5"
            >
              Modelo e ano do carro
            </label>
            <input
              id="booking-car"
              type="text"
              value={car}
              onChange={(e) => setCar(e.target.value)}
              placeholder="Ex.: HB20 2021"
              className="w-full rounded-xl border border-white/15 bg-[#140b12] px-4 py-2.5 text-sm text-[#FBF7FA] placeholder:text-[#CAB8C4]/45 focus:border-[#F4156A] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="booking-service"
              className="block text-xs font-medium text-[#FBF7FA] mb-1.5"
            >
              Como podemos ajudar?
            </label>
            <select
              id="booking-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#140b12] px-4 py-2.5 text-sm text-[#FBF7FA] focus:border-[#F4156A] focus:outline-none"
            >
              {SERVICES.map((s) => (
                <option key={s.title} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="booking-notes"
              className="block text-xs font-medium text-[#FBF7FA] mb-1.5"
            >
              Algum detalhe ou sintoma? (opcional)
            </label>
            <textarea
              id="booking-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex.: barulho leve ao frear, luz de óleo acendeu..."
              className="w-full rounded-xl border border-white/15 bg-[#140b12] px-4 py-2.5 text-sm text-[#FBF7FA] placeholder:text-[#CAB8C4]/45 focus:border-[#F4156A] focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#45C9A5] px-5 py-3 text-sm font-bold text-[#0F241F] hover:bg-[#5cdbb8] transition-colors cursor-pointer"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Abrir conversa no WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}
