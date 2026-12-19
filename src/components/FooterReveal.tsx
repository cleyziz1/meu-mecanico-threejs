import { useEffect, useRef, useState } from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONTACT } from '../data/siteData';
import { buildWhatsAppQuickUrl } from '../lib/whatsapp';
import { FacebookIcon, InstagramIcon, TwitterIcon } from './SocialIcons';

export function FooterReveal() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [reveal, setReveal] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) {
      setReveal(100);
      return;
    }

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Reveal between 60% and 95% visibility entering viewport (site-conceito calibrated rule)
      const progress = Math.min(
        Math.max((vh - rect.top) / (rect.height * 0.85), 0),
        1
      );
      setReveal(Math.round(progress * 100));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0F080D] border-t border-white/10 pt-20 pb-10 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-12 pb-16 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <h3 className="font-display text-2xl font-bold text-[#FBF7FA]">
              Meu Mecânico
            </h3>
            <p className="text-sm leading-relaxed text-[#CAB8C4] max-w-md">
              Oficina mecânica pioneira fundada por Agda Oliver em 2010, na cidade
              de Ceilândia-DF. Manutenção geral de veículos leves com ética,
              transparência e acolhimento.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={BRAND_CONTACT.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Meu Mecânico"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#FBF7FA] hover:bg-[#F4156A] hover:border-[#F4156A] transition-colors"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={BRAND_CONTACT.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Meu Mecânico"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#FBF7FA] hover:bg-[#F4156A] hover:border-[#F4156A] transition-colors"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={BRAND_CONTACT.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter Meu Mecânico"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#FBF7FA] hover:bg-[#F4156A] hover:border-[#F4156A] transition-colors"
              >
                <TwitterIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold text-[#FBF7FA]">Navegação</h4>
            <ul className="space-y-2 text-sm text-[#CAB8C4]">
              <li><a href="#quem-somos" className="hover:text-[#FFCD5E] transition-colors">Quem Somos</a></li>
              <li><a href="#servicos" className="hover:text-[#FFCD5E] transition-colors">Serviços & Diferenciais</a></li>
              <li><a href="#tpm" className="hover:text-[#FFCD5E] transition-colors">TPM Pit Stop</a></li>
              <li><a href="#reportagens" className="hover:text-[#FFCD5E] transition-colors">Reportagens & Mídia</a></li>
              <li><a href="#depoimentos" className="hover:text-[#FFCD5E] transition-colors">Depoimentos</a></li>
              <li><a href="#atendimento" className="hover:text-[#FFCD5E] transition-colors">Atendimento</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-semibold text-[#FBF7FA]">Contato direto</h4>
            <div className="space-y-2.5 text-sm text-[#CAB8C4]">
              <a
                href={BRAND_CONTACT.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 hover:text-[#FFCD5E] transition-colors"
              >
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#F4156A]" />
                <span>{BRAND_CONTACT.address}</span>
              </a>
              <a
                href={BRAND_CONTACT.phoneHref}
                className="flex items-center gap-2.5 hover:text-[#FFCD5E] transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#FFCD5E]" />
                <span>{BRAND_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppQuickUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#45C9A5] transition-colors"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#45C9A5]" />
                <span>WhatsApp {BRAND_CONTACT.whatsappDisplay}</span>
              </a>
            </div>
            <div className="pt-3 flex flex-wrap items-center gap-2 text-xs text-[#CAB8C4]">
              <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-medium text-[#FBF7FA]">
                Visa
              </span>
              <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-medium text-[#FBF7FA]">
                MasterCard
              </span>
              <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-medium">
                Convênio ANTT
              </span>
            </div>
          </div>
        </div>

        {/* Scroll-revealed textured giant wordmark (site-conceito signature footer) */}
        <div className="py-12 sm:py-16 flex justify-center overflow-hidden">
          <div
            className="footer-wordmark-wrap text-[clamp(2.8rem,12vw,9.5rem)]"
            aria-hidden="true"
          >
            <span className="footer-wordmark-base">Meu Mecânico</span>
            <span
              className="footer-wordmark-fill"
              style={{
                clipPath: `inset(${Math.max(0, 100 - reveal)}% 0 0 0)`,
              }}
            >
              Meu Mecânico
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/10 text-xs text-[#CAB8C4]/80 sm:pr-36">
          <p>
            Meu Mecânico — Oficina Mecânica para Mulher. Dados e história
            inspirados no site original (2010–2020).
          </p>
          <p className="text-center sm:text-right">
            Site conceito criado para demonstração. Não é o site oficial da marca.
          </p>
        </div>
      </div>
    </footer>
  );
}
