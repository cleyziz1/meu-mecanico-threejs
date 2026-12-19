import { useState, useEffect } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BRAND_CONTACT } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Quem Somos', href: '#quem-somos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'TPM Pit Stop', href: '#tpm' },
  { label: 'Reportagens', href: '#reportagens' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Atendimento', href: '#atendimento' },
];

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={compact ? 28 : 34}
        height={compact ? 28 : 34}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="11"
          fill="#C22584"
        />
        {/* Stylized ribbon bow inspired by the original Meu Mecânico logo */}
        <path
          d="M20 20C15.5 14.5 9.5 14.5 9.5 20C9.5 25.5 15.5 25.5 20 20Z"
          fill="#FBF7FA"
        />
        <path
          d="M20 20C24.5 14.5 30.5 14.5 30.5 20C30.5 25.5 24.5 25.5 20 20Z"
          fill="#FBF7FA"
        />
        <circle cx="20" cy="20" r="3.4" fill="#FFCD5E" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-tight text-[#FBF7FA]">
          Meu Mecânico
        </span>
        {!compact && (
          <span className="text-[11px] font-medium text-[#CAB8C4] mt-0.5">
            A oficina mecânica da mulher
          </span>
        )}
      </span>
    </span>
  );
}

export function Navbar({ onOpenBooking }: { onOpenBooking: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#140b12]/88 backdrop-blur-md border-b border-white/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#topo" className="shrink-0" aria-label="Início Meu Mecânico">
          <BrandMark />
        </a>

        <nav
          className="hidden xl:flex items-center gap-6"
          aria-label="Navegação principal"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[13px] font-medium text-[#FBF7FA]/85 hover:text-[#FFCD5E] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href={BRAND_CONTACT.phoneHref}
            className="whitespace-nowrap inline-flex items-center gap-2 rounded-full bg-[#FFCD5E] px-4 py-2 text-xs font-bold text-[#1D1018] hover:bg-[#ffd97f] transition-colors"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {BRAND_CONTACT.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={onOpenBooking}
            className="whitespace-nowrap rounded-full border border-white/20 bg-white/8 px-4 py-2 text-xs font-semibold text-[#FBF7FA] hover:bg-[#F4156A] hover:border-[#F4156A] transition-colors cursor-pointer"
          >
            Agendar revisão
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#FBF7FA] shrink-0"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="xl:hidden border-t border-white/10 bg-[#140b12]/96 backdrop-blur-lg px-5 py-6">
          <nav className="flex flex-col gap-4" aria-label="Menu mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-base font-medium text-[#FBF7FA]/90 hover:text-[#FFCD5E]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 pt-4 border-t border-white/10 flex flex-col gap-3">
              <a
                href={BRAND_CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFCD5E] px-4 py-3 text-sm font-bold text-[#1D1018]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Ligar {BRAND_CONTACT.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenBooking();
                }}
                className="rounded-full bg-[#F4156A] px-4 py-3 text-sm font-semibold text-white cursor-pointer"
              >
                Agendar pelo WhatsApp
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
