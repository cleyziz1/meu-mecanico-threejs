import { useMemo, useState } from 'react';
import {
  Award,
  BatteryCharging,
  Calendar,
  Coffee,
  Mail,
  MapPin,
  MessageCircle,
  Newspaper,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Tv,
  Wifi,
  Wrench,
} from 'lucide-react';
import { InstagramIcon } from './components/SocialIcons';
import { buildWhatsAppQuickUrl } from './lib/whatsapp';
import {
  ALBUM_HIGHLIGHTS,
  AWARDS_TIMELINE,
  BRAND_CONTACT,
  HERO_MODES,
  PRESS_ITEMS,
  SERVICES,
  TESTIMONIALS,
  VALUES_LIST,
  type PressItem,
} from './data/siteData';
import { Navbar } from './components/Navbar';
import { WorkshopScene3D } from './components/WorkshopScene3D';
import { FooterReveal } from './components/FooterReveal';
import { BookingModal } from './components/BookingModal';

type PressFilter = 'todas' | PressItem['category'];

const PRESS_FILTERS: { id: PressFilter; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'tv', label: 'TV & Vídeo' },
  { id: 'imprensa', label: 'Imprensa' },
  { id: 'premio', label: 'Prêmios' },
  { id: 'palestra', label: 'Palestras' },
];

export default function App() {
  const [activeModeId, setActiveModeId] = useState<'oficina' | 'tpm' | 'premio'>('oficina');
  const [pressFilter, setPressFilter] = useState<PressFilter>('todas');
  const [showAllTestimonials, setShowAllTestimonials] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  const activeMode = useMemo(
    () => HERO_MODES.find((m) => m.id === activeModeId) ?? HERO_MODES[0],
    [activeModeId]
  );

  const filteredPress = useMemo(
    () =>
      pressFilter === 'todas'
        ? PRESS_ITEMS
        : PRESS_ITEMS.filter((item) => item.category === pressFilter),
    [pressFilter]
  );

  const visibleTestimonials = showAllTestimonials
    ? TESTIMONIALS
    : TESTIMONIALS.slice(0, 6);

  return (
    <div id="topo" className="min-h-screen bg-[#140b12] text-[#FBF7FA]">
      <Navbar onOpenBooking={() => setBookingOpen(true)} />

      {/* =======================================================
          HERO STAGE (site-conceito + Three.js interactive rotor)
      ======================================================== */}
      <section
        className="hero-stage relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-28 pb-10 px-5 sm:px-8"
        style={{ backgroundColor: activeMode.bgColor }}
      >
        {/* Subtle radial atmospheric glow linked to active mode */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 h-[640px] w-[640px] rounded-full blur-[130px] opacity-35 transition-colors duration-700"
          style={{ backgroundColor: activeMode.accentColor }}
        />

        {/* Giant background word (site-conceito signature) */}
        <div
          aria-hidden="true"
          className="hero-giant-word absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[clamp(4.5rem,17vw,15rem)]"
          style={{ color: activeMode.wordColor }}
        >
          {activeMode.giantWord}
        </div>

        {/* Hero Main Content */}
        <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-12">
          {/* Left editorial copy */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <p
              className="text-sm font-semibold tracking-wide transition-colors duration-500"
              style={{ color: activeMode.accentColor }}
            >
              {activeMode.subtitle}
            </p>
            <h1 className="font-display text-[clamp(2.35rem,5vw,4.35rem)] font-extrabold leading-[1.03] tracking-tight text-[#FBF7FA]">
              {activeMode.headline}
            </h1>
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#E7D8E2]">
              {activeMode.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-[#140b12] transition-transform duration-200 hover:scale-[1.02] cursor-pointer"
                style={{ backgroundColor: activeMode.accentColor }}
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Agendar pelo WhatsApp
              </button>
              <a
                href={activeMode.ctaHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/6 px-6 py-3.5 text-sm font-semibold text-[#FBF7FA] hover:bg-white/14 transition-colors"
              >
                {activeMode.ctaLabel}
              </a>
            </div>
          </div>

          {/* Right interactive Three.js sculpture */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <WorkshopScene3D
              accentHex={activeMode.accentColor}
              rimHex={activeMode.rimLightColor}
            />
            <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/35 backdrop-blur-sm border border-white/10 px-3 py-1 text-[11px] font-medium text-[#FBF7FA]/75">
              Interativo 3D · mova o mouse
            </span>
          </div>
        </div>

        {/* Bottom Mode Switcher (site-conceito flavor/theme switcher) */}
        <div className="relative z-10 mx-auto mt-8 flex w-full max-w-7xl flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/12 pt-5 sm:pr-36">
          <div
            className="inline-flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Explorar facetas da oficina"
          >
            {HERO_MODES.map((mode) => {
              const selected = mode.id === activeModeId;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveModeId(mode.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#FBF7FA] text-[#140b12] shadow-lg'
                      : 'border border-white/15 bg-white/5 text-[#FBF7FA]/80 hover:bg-white/12'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: mode.accentColor }}
                  />
                  {mode.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#E7D8E2]/75">
            {BRAND_CONTACT.address}
          </p>
        </div>
      </section>

      {/* =======================================================
          QUEM SOMOS & HISTÓRIA (Light editorial canvas)
      ======================================================== */}
      <section
        id="quem-somos"
        className="bg-[#FAF5F8] text-[#1D1018] py-24 sm:py-28 px-5 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-[#C22584]">
                Nossa história
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.06] tracking-tight">
                Pioneirismo, ética e cuidado real desde 2010
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-[#4A3342]">
                <p>
                  A <strong>Meu Mecânico</strong> iniciou suas atividades voltadas
                  à reparação automotiva em 2010, na cidade de{' '}
                  <strong>Ceilândia — DF</strong>. Somos especializados em
                  manutenção geral de veículos leves e aprimoramos nossos serviços
                  continuamente com treinamentos junto a parceiros como{' '}
                  <strong>Sebrae, Senai, Cofap, Magneti Marelli, Luk e Frasle</strong>.
                </p>
                <p>
                  Instalada em um ponto estratégico de Ceilândia-Sul — próxima à
                  Academia de Polícia Civil, à Estação Metropolitana (Rodoviária
                  de Taguatinga) e à rua da Administração Regional — nossa loja é
                  ampla, limpa e organizada.
                </p>
                <p>
                  Ganhadora do <strong>Prêmio Empreendedor Destaque 2011 e 2012</strong>,
                  a fundadora <strong>Agda Oliver</strong> conquistou em 2013 o{' '}
                  <strong>Prêmio Sebrae Mulher de Negócios em nível nacional</strong>,
                  entregue pelo presidente do Sebrae Luiz Barretto e pela
                  secretária da Presidência da República Tatau Godinho.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="relative overflow-hidden rounded-[2rem] shadow-2xl">
                <img
                  src="./images/oficina-editorial.jpg"
                  alt="Mecânica da oficina Meu Mecânico segurando torquímetro cromado em ambiente limpo e iluminado"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#140b12]/90 via-[#140b12]/45 to-transparent p-6 text-white">
                  <p className="font-display text-lg font-bold">
                    Agda Oliver & equipe Meu Mecânico
                  </p>
                  <p className="text-xs text-white/80">
                    Prêmio Nacional Sebrae Mulher de Negócios · Ceilândia-DF
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Missão, Visão e Valores */}
          <div className="mt-20 grid gap-6 md:grid-cols-3">
            <article className="rounded-3xl bg-white p-8 shadow-sm border border-[#1D1018]/8">
              <h3 className="font-display text-xl font-bold text-[#C22584]">
                Missão
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4A3342]">
                Oferecer serviços de reparação automotiva para mulheres de forma
                inovadora. Superar a expectativa de todos com ética e transparência.
              </p>
            </article>

            <article className="rounded-3xl bg-white p-8 shadow-sm border border-[#1D1018]/8">
              <h3 className="font-display text-xl font-bold text-[#C22584]">
                Visão
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4A3342]">
                Ser a primeira rede de oficina mecânica para mulheres no Brasil,
                expandindo nosso modelo acolhedor e transparente por meio de
                filiais e franquias.
              </p>
            </article>

            <article className="rounded-3xl bg-white p-8 shadow-sm border border-[#1D1018]/8">
              <h3 className="font-display text-xl font-bold text-[#C22584]">
                Valores
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-[#4A3342]">
                {VALUES_LIST.map((val) => (
                  <li key={val} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F4156A]" />
                    <span>{val}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {/* Sequência cronológica (timeline real de 2010 a 2016) */}
          <div className="mt-20 border-t border-[#1D1018]/10 pt-14">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1D1018]">
              Trajetória e conquistas
            </h3>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {AWARDS_TIMELINE.map((step) => (
                <div
                  key={step.year}
                  className="border-t-2 border-[#C22584] pt-4 space-y-2"
                >
                  <p className="font-display text-xl font-extrabold text-[#C22584]">
                    {step.year}
                  </p>
                  <h4 className="text-sm font-bold text-[#1D1018]">
                    {step.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-[#5A4252]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================
          SERVIÇOS & SALA DE ESPERA (Dark plum stage)
      ======================================================== */}
      <section
        id="servicos"
        className="bg-[#140b12] text-[#FBF7FA] py-24 sm:py-28 px-5 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold text-[#FFCD5E]">
                O que fazemos pelo seu carro
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.06] tracking-tight">
                Todas as soluções em um único local, sem mistério
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base leading-relaxed text-[#CAB8C4]">
                Comodidade, conforto, garantia e acompanhamento contínuo. Os
                serviços abaixo reúnem o que nossa equipe realiza e os relatos
                mais citados pelas próprias clientes.
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="rounded-3xl border border-white/10 bg-[#1F111B] p-7 hover:border-[#F4156A]/50 transition-colors"
              >
                <span className="inline-block text-xs font-semibold text-[#FFCD5E]">
                  {service.highlight}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#FBF7FA]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#CAB8C4]">
                  {service.description}
                </p>
              </article>
            ))}
          </div>

          {/* Lounge & Transparent Workshop Experience */}
          <div className="mt-16 grid gap-10 lg:grid-cols-12 items-center rounded-[2.25rem] bg-[#1F111B] border border-white/10 overflow-hidden">
            <div className="lg:col-span-6 h-full">
              <img
                src="./images/lounge-espera.jpg"
                alt="Sala de espera climatizada com café e visão de vidro para a oficina limpa"
                className="h-full w-full min-h-[280px] object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-8 sm:p-12 space-y-6">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#FBF7FA]">
                Enquanto cuidamos do carro, você se sente em casa
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#CAB8C4]">
                Esqueça aquela oficina escura e barulhenta. Na Meu Mecânico você
                acompanha o serviço com transparência, em um espaço pensado para
                o seu conforto.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm text-[#FBF7FA]">
                <div className="flex items-center gap-2.5">
                  <Coffee className="h-4 w-4 text-[#FFCD5E]" />
                  <span>Café e acolhimento</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Wifi className="h-4 w-4 text-[#45C9A5]" />
                  <span>Wi-Fi gratuito</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#F4156A]" />
                  <span>Peças com garantia</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Wrench className="h-4 w-4 text-[#FFCD5E]" />
                  <span>Técnicos treinados</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#F4156A] px-6 py-3 text-sm font-bold text-white hover:bg-[#ff2b7d] transition-colors cursor-pointer"
              >
                Solicitar orçamento no WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================
          TPM PIT STOP (Signature #45C9A5 Teal/Mint section!)
      ======================================================== */}
      <section
        id="tpm"
        className="bg-[#45C9A5] text-[#0E241E] py-24 sm:py-28 px-5 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0E241E]/10 px-4 py-1.5 text-xs font-bold text-[#0E241E]">
                <BatteryCharging className="h-4 w-4" />
                Parceria Meu Mecânico + Heliar Baterias
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.03] tracking-tight">
                TPM Pit Stop
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#0E241E]/85">
                Veja como foi nosso evento comemorativo para o Dia da Mulher em
                parceria com a <strong>Heliar Baterias</strong>. Fizemos testes
                gratuitos de baterias e ajudamos motoristas a conhecer melhor o
                funcionamento e os cuidados corretos nos automóveis.
              </p>
              <p className="text-sm font-semibold text-[#0E241E]/80">
                A todas que participaram, nosso sincero obrigado!
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] shadow-2xl border border-[#0E241E]/10">
                <img
                  src="./images/tpm-pitstop.jpg"
                  alt="Técnica realizando teste digital gratuito de bateria no evento TPM Pit Stop"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 3 Álbuns de fotos originais */}
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {ALBUM_HIGHLIGHTS.map((album) => (
              <article
                key={album.id}
                className="flex flex-col overflow-hidden rounded-3xl bg-[#0E241E] text-[#FBF7FA] shadow-xl"
              >
                <img
                  src={album.image}
                  alt={album.title}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-6 space-y-3">
                  <span className="text-xs font-semibold text-[#FFCD5E]">
                    {album.tag}
                  </span>
                  <h3 className="font-display text-xl font-bold">
                    {album.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#CBE3DC] flex-1">
                    {album.description}
                  </p>
                  <p className="pt-2 text-xs text-[#45C9A5] font-medium">
                    {album.count}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          REPORTAGENS & NA MÍDIA (Filterable press archive)
      ======================================================== */}
      <section
        id="reportagens"
        className="bg-[#140b12] text-[#FBF7FA] py-24 sm:py-28 px-5 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-[#F4156A]">
                O que estão falando da gente por aí
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.06] tracking-tight">
                Reportagens, TV e palestras
              </h2>
              <p className="text-sm sm:text-base text-[#CAB8C4]">
                Mais de 43 matérias e participações registradas no arquivo
                original da oficina — da Globo à Record, SBT e Discovery.
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filtrar reportagens por categoria"
            >
              {PRESS_FILTERS.map((f) => {
                const active = pressFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPressFilter(f.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#F4156A] text-white'
                        : 'border border-white/15 bg-white/5 text-[#CAB8C4] hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredPress.map((item) => {
              const Icon =
                item.category === 'tv'
                  ? Tv
                  : item.category === 'premio'
                  ? Award
                  : item.category === 'palestra'
                  ? Sparkles
                  : Newspaper;

              return (
                <article
                  key={`${item.title}-${item.date}`}
                  className="flex flex-col rounded-2xl border border-white/10 bg-[#1F111B] p-6 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#CAB8C4]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#FFCD5E]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.outlet}
                    </span>
                    <span>{item.date}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold leading-snug text-[#FBF7FA]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#CAB8C4]">
                    {item.summary}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =======================================================
          DEPOIMENTOS (Restored from original HTTP 500 archive!)
      ======================================================== */}
      <section
        id="depoimentos"
        className="bg-[#FAF5F8] text-[#1D1018] py-24 sm:py-28 px-5 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-[#C22584]">
              Voz de quem já passou por aqui
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.06] tracking-tight">
              Depoimentos restaurados de clientes reais
            </h2>
            <p className="text-sm sm:text-base text-[#5A4252]">
              No site antigo, a página de depoimentos exibia erro HTTP 500.
              Aqui reunimos os relatos das clientes e parceiros que construíram
              a reputação da Meu Mecânico.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleTestimonials.map((t) => (
              <article
                key={t.name}
                className="flex flex-col justify-between rounded-3xl bg-white p-7 shadow-sm border border-[#1D1018]/8"
              >
                <div>
                  <Quote
                    className="h-6 w-6 text-[#F4156A]/65 mb-4"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-[#3A2533]">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#1D1018]/8">
                  <p className="font-display text-base font-bold text-[#1D1018]">
                    {t.name}
                  </p>
                  <p className="text-xs text-[#C22584] font-medium">
                    {t.role ?? t.highlight}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAllTestimonials((prev) => !prev)}
              className="rounded-full border border-[#1D1018]/20 bg-white px-6 py-3 text-sm font-bold text-[#1D1018] hover:border-[#C22584] hover:text-[#C22584] transition-colors cursor-pointer"
            >
              {showAllTestimonials
                ? 'Mostrar menos depoimentos'
                : `Ver todos os ${TESTIMONIALS.length} depoimentos`}
            </button>
          </div>
        </div>
      </section>

      {/* =======================================================
          ATENDIMENTO & LOCALIZAÇÃO
      ======================================================== */}
      <section
        id="atendimento"
        className="bg-[#1B0B16] text-[#FBF7FA] py-24 px-5 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-[#FFCD5E]">
              Tudo para falar com a gente
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.06] tracking-tight">
              Atendimento direto em Ceilândia-Sul
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={BRAND_CONTACT.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-3xl border border-white/10 bg-[#25101F] p-7 hover:border-[#FFCD5E]/60 transition-colors space-y-3"
            >
              <MapPin className="h-6 w-6 text-[#F4156A]" />
              <h3 className="font-display text-lg font-bold">Endereço</h3>
              <p className="text-sm text-[#CAB8C4] leading-relaxed">
                {BRAND_CONTACT.address}
              </p>
              <span className="inline-block text-xs font-semibold text-[#FFCD5E]">
                Abrir no Google Maps
              </span>
            </a>

            <div className="rounded-3xl border border-white/10 bg-[#25101F] p-7 space-y-3">
              <Phone className="h-6 w-6 text-[#FFCD5E]" />
              <h3 className="font-display text-lg font-bold">Telefones</h3>
              <div className="space-y-1.5 text-sm">
                <a
                  href={BRAND_CONTACT.phoneHref}
                  className="block text-[#FBF7FA] hover:text-[#FFCD5E] font-medium"
                >
                  {BRAND_CONTACT.phoneDisplay}
                </a>
                <a
                  href={buildWhatsAppQuickUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#45C9A5] hover:underline font-medium"
                >
                  <MessageCircle className="h-4 w-4" />
                  {BRAND_CONTACT.whatsappDisplay}
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#25101F] p-7 space-y-3">
              <Mail className="h-6 w-6 text-[#F4156A]" />
              <h3 className="font-display text-lg font-bold">E-mail</h3>
              <div className="space-y-1.5 text-[13px] text-[#CAB8C4]">
                <a
                  href={`mailto:${BRAND_CONTACT.emailPrimary}`}
                  className="block hover:text-[#FFCD5E]"
                >
                  meumecanicoweb@<wbr />gmail.com
                </a>
                <a
                  href={`mailto:${BRAND_CONTACT.emailSecondary}`}
                  className="block hover:text-[#FFCD5E]"
                >
                  contato@<wbr />meumecanicoweb.com.br
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#25101F] p-7 space-y-3">
              <InstagramIcon className="h-6 w-6 text-[#45C9A5]" />
              <h3 className="font-display text-lg font-bold">Redes sociais</h3>
              <div className="space-y-1.5 text-sm text-[#CAB8C4]">
                <a
                  href={BRAND_CONTACT.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="block hover:text-[#FFCD5E]"
                >
                  Instagram: @meumecanicooficial
                </a>
                <a
                  href={BRAND_CONTACT.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="block hover:text-[#FFCD5E]"
                >
                  Facebook: /meumecanicodf
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterReveal />

      {/* Floating WhatsApp CTA (fixed from dead # anchor on original site) */}
      <button
        type="button"
        onClick={() => setBookingOpen(true)}
        aria-label="Agendar revisão pelo WhatsApp"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#45C9A5] px-5 py-3.5 text-sm font-bold text-[#0E241E] shadow-2xl hover:bg-[#5adcb8] transition-transform hover:scale-105 cursor-pointer"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
