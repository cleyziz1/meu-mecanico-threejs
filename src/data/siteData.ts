export interface HeroMode {
  id: 'oficina' | 'tpm' | 'premio';
  label: string;
  giantWord: string;
  subtitle: string;
  headline: string;
  description: string;
  bgColor: string;
  accentColor: string;
  rimLightColor: string;
  wordColor: string;
  ctaLabel: string;
  ctaHref: string;
}

export const HERO_MODES: HeroMode[] = [
  {
    id: 'oficina',
    label: 'Oficina',
    giantWord: 'MECÂNICA',
    subtitle: 'Desde 2010 em Ceilândia — DF',
    headline: 'A oficina mecânica feita de mulheres para mulheres',
    description:
      'Manutenção automotiva com ética, transparência e respeito. Explicamos cada detalhe do seu carro sem enrolação, em um ambiente limpo, climatizado e acolhedor.',
    bgColor: '#1B0B16',
    accentColor: '#F4156A',
    rimLightColor: '#FF4E98',
    wordColor: 'rgba(244, 21, 106, 0.16)',
    ctaLabel: 'Conheça nossa história',
    ctaHref: '#quem-somos',
  },
  {
    id: 'tpm',
    label: 'TPM Pit Stop',
    giantWord: 'PIT STOP',
    subtitle: 'O mundo de vantagens para a mulher',
    headline: 'Check-up, bateria e cuidado pensado para o seu dia a dia',
    description:
      'Do evento comemorativo TPM Pit Stop em parceria com a Heliar Baterias às palestras gratuitas de mecânica para mulheres, transformamos o cuidado automotivo em confiança.',
    bgColor: '#0A221D',
    accentColor: '#45C9A5',
    rimLightColor: '#5AF2CA',
    wordColor: 'rgba(69, 201, 165, 0.17)',
    ctaLabel: 'Ver TPM Pit Stop',
    ctaHref: '#tpm',
  },
  {
    id: 'premio',
    label: 'Prêmios',
    giantWord: 'SEBRAE',
    subtitle: 'Reconhecimento nacional',
    headline: 'Vencedora do Prêmio Sebrae Mulher de Negócios',
    description:
      'Ganhadora do Empreendedor Destaque 2011 e 2012 e do Prêmio Nacional Sebrae Mulher de Negócios em 2013 com Agda Oliver — destaque na Globo, Record, SBT e Discovery.',
    bgColor: '#211808',
    accentColor: '#FFCD5E',
    rimLightColor: '#FFD97A',
    wordColor: 'rgba(255, 205, 94, 0.16)',
    ctaLabel: 'Ver reportagens',
    ctaHref: '#reportagens',
  },
];

export const BRAND_CONTACT = {
  phoneDisplay: '(61) 3372-4784',
  phoneHref: 'tel:+556133724784',
  whatsappDisplay: '(61) 98118-1027',
  whatsappNumber: '5561981181027',
  emailPrimary: 'meumecanicoweb@gmail.com',
  emailSecondary: 'contato@meumecanicoweb.com.br',
  address: 'QNM 09 Conjunto "H" Lote 03 — Ceilândia-Sul, Brasília/DF',
  addressRef:
    'Próximo à Academia de Polícia Civil, Estação Metropolitana (Rodoviária de Taguatinga) e à rua da Administração Regional.',
  mapsUrl:
    'https://www.google.com.br/maps?q=meu+mecanico&hl=pt-BR&sll=-14.239424,-53.186502&sspn=47.015107,86.572266&vpsrc=0&t=h&z=13',
  socials: {
    instagram: 'https://www.instagram.com/meumecanicooficial/',
    facebook: 'https://www.facebook.com/meumecanicodf',
    twitter: 'https://twitter.com/meumecanico',
  },
};

export interface ServiceItem {
  title: string;
  description: string;
  highlight: string;
}

export const SERVICES: ServiceItem[] = [
  {
    title: 'Manutenção geral de veículos leves',
    description:
      'Revisões preventivas e corretivas completas com peças de parceiros reconhecidos: Cofap, Magneti Marelli, Luk e Frasle.',
    highlight: 'Revisão completa',
  },
  {
    title: 'Troca de óleo e filtros',
    description:
      'Verificação ágil de lubrificantes, filtros e fluidos com orientação clara sobre o prazo ideal para a próxima troca.',
    highlight: 'Atendimento rápido',
  },
  {
    title: 'Alinhamento e balanceamento',
    description:
      'Estabilidade, segurança nas curvas e maior vida útil dos pneus com diagnóstico preciso na sua frente.',
    highlight: 'Segurança',
  },
  {
    title: 'Baterias e elétrica leve',
    description:
      'Testes de bateria e entrega rápida — parceria histórica com a Heliar Baterias nos eventos TPM Pit Stop.',
    highlight: 'Parceria Heliar',
  },
  {
    title: 'Funilaria, lanternagem e estética',
    description:
      'Cuidado visual para o seu carro, incluindo kit de cristalização de para-brisa para maior visibilidade na chuva.',
    highlight: 'Acabamento',
  },
  {
    title: 'Diagnóstico e suporte por telefone',
    description:
      'Dúvidas no caminho ou luz acesa no painel? Nossa equipe orienta você pelo telefone ou WhatsApp antes mesmo da visita.',
    highlight: 'Sem mistério',
  },
];

export const VALUES_LIST = [
  'Em primeiro lugar a crença e devoção a Deus. A Ele, toda a nossa gratidão.',
  'Respeito à pessoa.',
  'Criatividade.',
  'Ética.',
  'Comprometimento.',
  'Inovação.',
  'Qualidade.',
];

export const AWARDS_TIMELINE = [
  {
    year: '2010',
    title: 'Fundação em Ceilândia — DF',
    description:
      'Nasce a Meu Mecânico com o propósito de oferecer reparação automotiva inovadora, acolhedora e transparente para mulheres.',
  },
  {
    year: '2011',
    title: 'Prêmio Empreendedor Destaque',
    description:
      'Primeiro reconhecimento pela gestão diferenciada, loja limpa, organizada e atendimento humanizado.',
  },
  {
    year: '2012',
    title: 'Bi-campeã Empreendedor Destaque',
    description:
      'Consolidação na mídia nacional com matérias no DFTV, Band Cidades, Domingo Espetacular (Record) e A Grande Ideia (SBT).',
  },
  {
    year: '2013',
    title: 'Prêmio Sebrae Mulher de Negócios Nacional',
    description:
      'Agda Oliver conquista o prêmio nacional entregue pelo presidente do Sebrae Luiz Barretto e pela secretária da Presidência Tatau Godinho.',
  },
  {
    year: '2014–2016',
    title: 'Palestras, TV e Visita da Sabrina Sato',
    description:
      'Participações no Encontro com Fátima Bernardes, Bom Dia Brasil, Programa da Sabrina, Discovery Home & Health e 5ª Palestra de Mecânica para Mulheres.',
  },
];

export interface PressItem {
  title: string;
  outlet: string;
  date: string;
  category: 'tv' | 'imprensa' | 'palestra' | 'premio';
  summary: string;
  url?: string;
}

export const PRESS_ITEMS: PressItem[] = [
  {
    title: 'Papo de especialistas: Agda Óliver e Ênio Pinto',
    outlet: 'YouTube / Sebrae',
    date: '2016',
    category: 'tv',
    summary: 'Bate-papo sobre empreendedorismo feminino, atendimento ao cliente e gestão de oficina mecânica.',
  },
  {
    title: '5ª Palestra de Mecânica Para Mulheres',
    outlet: 'Eventbrite / Meu Mecânico',
    date: '2015',
    category: 'palestra',
    summary: 'Encontro educativo ensinando noções práticas de manutenção preventiva e segurança automotiva para mulheres.',
  },
  {
    title: 'Programa da Sabrina & Propaganda Sabrina Sato',
    outlet: 'TV Record',
    date: '23/01/2015',
    category: 'tv',
    summary: 'Sabrina Sato visitou a oficina Meu Mecânico em Ceilândia, conheceu a equipe e deixou sua assinatura na parede.',
  },
  {
    title: 'Encontro com Fátima Bernardes',
    outlet: 'TV Globo',
    date: '19/02/2014',
    category: 'tv',
    summary: 'Destaque nacional para o modelo de oficina liderado por mulheres e o impacto positivo para as motoristas.',
  },
  {
    title: 'Bom Dia Brasil',
    outlet: 'G1 / TV Globo',
    date: '10/02/2014',
    category: 'tv',
    summary: 'Reportagem especial sobre empreendedorismo feminino no setor automotivo e confiança na hora do conserto.',
  },
  {
    title: 'De carona com elas — Petrobrás',
    outlet: 'M de Mulher (Abril)',
    date: '28/01/2014',
    category: 'imprensa',
    summary: 'História de Agda Oliver e como quebrou barreiras em um mercado historicamente masculino.',
  },
  {
    title: 'Discovery Home & Health — Mulheres que Perfumam',
    outlet: 'Discovery / Vimeo',
    date: '08/11/2013',
    category: 'tv',
    summary: 'Documentário retratando mulheres que transformam profissões tradicionais com talento e autenticidade.',
  },
  {
    title: 'Graxa e salto alto',
    outlet: 'Gazeta de Taguatinga',
    date: '25/10/2013',
    category: 'imprensa',
    summary: 'Matéria especial celebrando a presença feminina forte e técnica nos elevadores da Meu Mecânico.',
  },
  {
    title: 'Cresce 21,4% o número de mulheres empreendedoras',
    outlet: 'Globo Economia',
    date: '14/10/2013',
    category: 'imprensa',
    summary: 'A Meu Mecânico é citada como case de sucesso no avanço do empreendedorismo feminino no Brasil.',
  },
  {
    title: 'Prêmio Sebrae Mulher de Negócios (Nacional)',
    outlet: 'Sebrae / FNQ',
    date: '08/03/2013',
    category: 'premio',
    summary: 'Premiação nacional entregue em Brasília, levando as vencedoras a uma missão técnica na Alemanha.',
  },
  {
    title: 'Programa Roberto Justus +',
    outlet: 'Record / R7',
    date: '07/10/2013',
    category: 'tv',
    summary: 'Agda Oliver compartilha os desafios e acertos da oficina feita para encantar clientes mulheres.',
  },
  {
    title: 'Pequenas Empresas & Grandes Negócios (PEGN)',
    outlet: 'Globo',
    date: '15/04/2013',
    category: 'premio',
    summary: 'Reportagens em 2012 e 2013 destacando o modelo de atendimento transparente e a expansão da marca.',
  },
  {
    title: 'Programa da Tarde com Ana Hickmann',
    outlet: 'TV Record',
    date: '06/03/2013',
    category: 'tv',
    summary: 'Especial de Dia da Mulher apresentando a rotina e os diferenciais da oficina Meu Mecânico.',
  },
  {
    title: 'Domingo Espetacular',
    outlet: 'TV Record',
    date: '08/10/2012',
    category: 'tv',
    summary: 'Exibição em horário nobre para todo o Brasil sobre o sucesso da oficina voltada ao público feminino.',
  },
  {
    title: 'A Grande Ideia',
    outlet: 'SBT',
    date: '15/07/2012',
    category: 'tv',
    summary: 'Destaque como ideia inovadora de negócio no mercado automotivo brasileiro.',
  },
  {
    title: 'DFTV, Band Cidades e CNT Notícias',
    outlet: 'TV Regional DF',
    date: '2012',
    category: 'tv',
    summary: 'Cobertura regional contínua acompanhando o crescimento da oficina em Ceilândia-Sul.',
  },
  {
    title: '4ª e 3ª Palestra de Mecânica para Mulheres',
    outlet: 'YouTube / Meu Mecânico',
    date: '2013–2014',
    category: 'palestra',
    summary: 'Série de palestras gratuitas desmistificando painel, pneus, água, óleo e segurança no trânsito.',
  },
  {
    title: 'Afinidade Sebrae: Meu Mecânico x Edijeovacar',
    outlet: 'Sebrae / YouTube',
    date: '2014',
    category: 'premio',
    summary: 'Série especial de troca de experiências entre oficinas de referência no Distrito Federal.',
  },
];

export interface Testimonial {
  name: string;
  role?: string;
  quote: string;
  highlight: string;
}

/**
 * Os 18 depoimentos reais do arquivo /depoimentos/ do site original
 * (que apresentavam erro HTTP 500 na listagem antiga, agora restaurados).
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Eliane Thomaz',
    role: 'Gerente PJ Itaú',
    highlight: 'Confiança total',
    quote:
      'Atendimento exemplar e transparência em cada etapa do serviço. Saímos da oficina sabendo exatamente o que foi feito no carro.',
  },
  {
    name: 'Paula Penha',
    role: 'Executiva de negócios da Tim',
    highlight: 'Ambiente acolhedor',
    quote:
      'Ser recebida em uma oficina limpa, organizada e climatizada, com café e respeito, muda totalmente a experiência de cuidar do carro.',
  },
  {
    name: 'Fernando César',
    role: 'Servidor Público do DF',
    highlight: 'Profissionalismo',
    quote:
      'Mesmo sendo homem, recomendo de olhos fechados pela honestidade, rapidez e qualidade técnica de toda a equipe da Agda Óliver.',
  },
  {
    name: 'Thais Almeida',
    highlight: 'Atendimento humanizado',
    quote:
      'Explicam cada problema com calma e sem termos complicados. Me senti segura desde a primeira visita.',
  },
  {
    name: 'Wanessa Montes',
    highlight: 'Troca de óleo & revisão',
    quote:
      'Sempre ágeis e atenciosos. Faço toda a manutenção preventiva do meu carro na Meu Mecânico sem preocupação.',
  },
  {
    name: 'Aline Nascimento',
    highlight: 'Alinhamento e balanceamento',
    quote:
      'Serviço impecável e equipe sempre pronta para ajudar. A sala de espera com Wi-Fi torna tudo muito mais prático.',
  },
  {
    name: 'Eveline Pereira',
    highlight: 'Ética e transparência',
    quote:
      'Nunca mais fiquei insegura na hora de levar o carro na oficina. A equipe mostra as peças e orienta com honestidade.',
  },
  {
    name: 'Jessica Wellene',
    highlight: 'Bateria entregue com rapidez',
    quote:
      'Quando precisei de socorro rápido com bateria, fui prontamente atendida. Cuidado que faz toda diferença no dia a dia.',
  },
  {
    name: 'Rafaella Amaral',
    highlight: 'Cliente fiel — 2 depoimentos',
    quote:
      'Já voltei várias vezes e sempre saio satisfeita. É a única oficina onde me sinto realmente respeitada como motorista.',
  },
  {
    name: 'Rebeca Luisy',
    highlight: 'Orientação pelo telefone',
    quote:
      'Me ajudaram inclusive por telefone antes mesmo de chegar na oficina. Esse cuidado mostra o carinho com cada cliente.',
  },
  {
    name: 'Viviane Amorim',
    highlight: 'Cristalização de para-brisa',
    quote:
      'Além da revisão, adorei os mimos e cuidados extras com o carro. Dá gosto recomendar para todas as amigas.',
  },
  {
    name: 'Denise Taguary',
    highlight: 'Oficina impecável',
    quote:
      'Limpa, organizada e com profissionais capacitados. Parabéns à Agda e toda a equipe pelo trabalho inspirador.',
  },
  {
    name: 'Fernanda Guimarães',
    highlight: 'Funilaria e lanternagem',
    quote:
      'Meu carro ficou novo! Cumpriram o prazo combinado e me mantiveram informada durante todo o processo.',
  },
  {
    name: 'Jessica Silva',
    highlight: 'Equipe nota 10',
    quote:
      'A gente percebe a diferença no primeiro "bom dia". Respeito, atenção aos detalhes e preço justo.',
  },
  {
    name: 'Marlly Collares',
    highlight: 'Conforto na espera',
    quote:
      'Ambiente climatizado, café quentinho e atendimento diferenciado — tudo pensado para a mulher se sentir em casa.',
  },
  {
    name: 'Maria Dasdores',
    highlight: 'Recomendação garantida',
    quote:
      'Recomendo para minha família e amigas. Uma oficina que honra o nome que tem e valoriza cada cliente.',
  },
];

export const ALBUM_HIGHLIGHTS = [
  {
    id: 'tpm-heliar',
    tag: 'Evento Dia da Mulher',
    title: 'TPM Pit Stop — Heliar Baterias',
    description:
      'Testes gratuitos de bateria, orientação sobre o uso correto nos automóveis e muita troca de conhecimento com a equipe Meu Mecânico e Heliar.',
    image: './images/tpm-pitstop.jpg',
    count: '23 fotos no arquivo original',
  },
  {
    id: 'sabrina',
    tag: 'Visita especial',
    title: 'Sabrina Sato visita a Meu Mecânico',
    description:
      'Um dia inesquecível com a estrela Sabrina Sato conhecendo a oficina, abraçando a equipe e assinando o mural "Sabrina Esteve aqui".',
    image: './images/equipe-mulheres.jpg',
    count: '8 fotos no arquivo original',
  },
  {
    id: 'dia-a-dia',
    tag: 'Bastidores',
    title: 'Quem faz o nosso dia a dia',
    description:
      'Os bastidores da nossa oficina em Ceilândia-Sul: organização, técnica, parceria com fornecedores e clientes satisfeitas.',
    image: './images/lounge-espera.jpg',
    count: '16 fotos no arquivo original',
  },
];
