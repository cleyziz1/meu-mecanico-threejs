import { BRAND_CONTACT } from '../data/siteData';

export interface BookingRequest {
  name?: string;
  car?: string;
  service: string;
  notes?: string;
}

/**
 * Pure deep module for composing WhatsApp links.
 * Returns a validated URL string without side effects, keeping callers simple and testable.
 */
export function buildWhatsAppBookingUrl(request: BookingRequest): string {
  const clean = (value?: string) => (value ?? '').trim();
  const lines = [
    'Olá, equipe Meu Mecânico!',
    clean(request.name)
      ? `Meu nome é ${clean(request.name)}.`
      : 'Gostaria de agendar um atendimento.',
    clean(request.car) ? `Veículo: ${clean(request.car)}` : '',
    `Serviço desejado: ${clean(request.service)}`,
    clean(request.notes) ? `Observação: ${clean(request.notes)}` : '',
  ].filter(Boolean);

  return `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export function buildWhatsAppQuickUrl(message?: string): string {
  const text =
    message ??
    'Olá! Vim pelo site Meu Mecânico e gostaria de tirar uma dúvida ou agendar uma revisão.';
  return `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
