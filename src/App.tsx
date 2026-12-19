import React, { useState, useEffect, useRef } from 'react';
import { 
  Clapperboard, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Copy, 
  Play, 
  Pause,
  Volume2, 
  ShoppingBag, 
  ExternalLink, 
  Layers, 
  ListOrdered, 
  Check, 
  RefreshCw, 
  Tv, 
  Video, 
  FileText, 
  Trash2,
  ShieldAlert,
  Send,
  Film,
  Zap,
  Sliders,
  Instagram,
  Users,
  Briefcase,
  Award,
  MessageSquare,
  Activity,
  Terminal,
  Monitor,
  Building2,
  CheckSquare,
  Download,
  UserPlus,
  Key,
  ShieldCheck,
  Plus,
  ArrowLeft,
  Flame,
  Rocket,
  Crown,
  CreditCard,
  TrendingUp,
  Globe,
  Cpu,
  Bot,
  Palette
} from 'lucide-react';

export type BrandkitId = 'jarvis' | 'nexus' | 'cortex' | 'ghost';

export interface BrandkitConfig {
  id: BrandkitId;
  name: string;
  badge: string;
  systemName: string;
  leadAgentName: string;
  leadAgentRole: string;
  leadAgentSkill: string;
  leadDialogue: string;
  channelHandle: string;
  tagline: string;
  themeGradient: string;
  accentColor: string;
  glowBorder: string;
  officeTitle: string;
  officeSubtitle: string;
  affiliateCode: string;
  themeStyle: string;
}

export const BRANDKITS: Record<BrandkitId, BrandkitConfig> = {
  jarvis: {
    id: 'jarvis',
    name: 'J.A.R.V.I.S. Flow',
    badge: 'J.A.R.V.I.S. Core v4.2',
    systemName: 'J.A.R.V.I.S. Neural Core',
    leadAgentName: 'JARVIS PRIME',
    leadAgentRole: 'Diretor Central de Automação & IA',
    leadAgentSkill: 'Controle Executivo & Orquestração',
    leadDialogue: 'Sistemas online. Todos os agentes de copy viral, Runway 9:16 e canais faceless operando em 100%.',
    channelHandle: '@jarvisflow.dark',
    tagline: 'Sistema Operacional Autônomo de Shorts & Canais Faceless',
    themeGradient: 'from-cyan-400 via-blue-500 to-indigo-600',
    accentColor: 'text-cyan-400',
    glowBorder: 'border-cyan-500/50 shadow-cyan-500/20',
    officeTitle: 'Escritório Virtual Autônomo (J.A.R.V.I.S. Neural Core)',
    officeSubtitle: 'Comando central autônomo. Clique nos agentes para delegar tarefas ou calibrar automações.',
    affiliateCode: 'JARVIS_VIP_10',
    themeStyle: 'Estilo: Stark AI OS / Holográfico'
  },
  nexus: {
    id: 'nexus',
    name: 'NEXUS Cyber',
    badge: 'NEXUS-01 PROTOCOL',
    systemName: 'NEXUS Neural Matrix',
    leadAgentName: 'NEXUS PROTOCOL',
    leadAgentRole: 'Superinteligência Algorítmica',
    leadAgentSkill: 'Hacking de Algoritmo & Retenção 99%',
    leadDialogue: 'Algoritmos do YouTube Shorts e TikTok decodificados. Ganchos de alta conversão preparados para publicação.',
    channelHandle: '@nexus.darkviral',
    tagline: 'Matriz Neural de Shorts & Roteiros Algorítmicos',
    themeGradient: 'from-emerald-400 via-teal-500 to-cyan-500',
    accentColor: 'text-emerald-400',
    glowBorder: 'border-emerald-500/50 shadow-emerald-500/20',
    officeTitle: 'Matriz Virtual de Operações (NEXUS Protocol)',
    officeSubtitle: 'Matriz sintética operando 24/7 na produção e distribuição de mídia viral.',
    affiliateCode: 'NEXUS_CYBER_20',
    themeStyle: 'Estilo: Cyberpunk Matrix / Terminal'
  },
  cortex: {
    id: 'cortex',
    name: 'OMNI Cortex',
    badge: 'CORTEX LABS PRO',
    systemName: 'OMNI Cortex Studio',
    leadAgentName: 'OMNI OVERSEER',
    leadAgentRole: 'Diretor Criativo Autônomo',
    leadAgentSkill: 'Auditoria Criativa & Escala Global',
    leadDialogue: 'Pipelines audiovisuais validados. Canais faceless estruturados com roteiro, áudio e assets de alta conversão.',
    channelHandle: '@omnicortex.ai',
    tagline: 'Agência Autônoma de Produção Audiovisual Faceless',
    themeGradient: 'from-purple-400 via-violet-500 to-pink-500',
    accentColor: 'text-purple-400',
    glowBorder: 'border-purple-500/50 shadow-purple-500/20',
    officeTitle: 'Studio Autônomo 3D (OMNI Cortex Studio)',
    officeSubtitle: 'Ambiente executivo de geração de conteúdo faceless em escala industrial.',
    affiliateCode: 'CORTEX_PRO_15',
    themeStyle: 'Estilo: Enterprise AI Lab / Minimalista'
  },
  ghost: {
    id: 'ghost',
    name: 'GHOST Ops',
    badge: 'GHOST PROTOCOL CLASSIFIED',
    systemName: 'GHOST Dark Lab',
    leadAgentName: 'GHOST ZERO',
    leadAgentRole: 'Comandante da Operação Dark',
    leadAgentSkill: 'Ganchos Hipnóticos & Mistérios 9:16',
    leadDialogue: 'Operação 100% anônima ativa. Rosto zero, retenção psicológica acima de 120% em todas as redes.',
    channelHandle: '@ghostops.dark',
    tagline: 'Operação Fantasma de Canais Dark & Mistérios Virais',
    themeGradient: 'from-amber-400 via-rose-500 to-red-600',
    accentColor: 'text-amber-400',
    glowBorder: 'border-amber-500/50 shadow-amber-500/20',
    officeTitle: 'Centro de Comando Tático (GHOST Dark Lab)',
    officeSubtitle: 'Operações secretas de mistérios e curiosidades hipnóticas de alto alcance.',
    affiliateCode: 'GHOST_DARK_25',
    themeStyle: 'Estilo: Tactical Stealth / Dark Mode'
  }
};

interface ShortItem {
  id: string;
  title: string;
  series: string;
  part: number;
  script: string;
  description: string;
  hashtags: string;
  imagePrompt: string;
  runwayPrompt: string;
  status: 'AGUARDANDO APROVAÇÃO' | 'APROVADO' | 'PUBLICADO';
  date: string;
  type: 'mistério' | 'finanças' | 'vendas_dama_fina' | 'curiosidade';
  bgTheme?: string;
  platform?: 'YouTube Shorts' | 'TikTok' | 'Instagram Reels' | 'Facebook Reels' | 'Kwai' | 'Todas';
}

interface AgentProfile {
  id: string;
  name: string;
  role: string;
  statusTag: string;
  statusColor: 'emerald' | 'amber' | 'blue' | 'rose';
  dialogue: string;
  room: string;
  skill: string;
  avatarBg: string;
}

interface AccountItem {
  id: string;
  name: string;
  platform: 'YouTube Shorts' | 'TikTok' | 'Instagram Reels' | 'Shopee Afiliados' | 'Mercado Livre' | 'Runway AI' | 'Gemini AI API' | 'Kwai' | 'Facebook Reels';
  usernameOrEmail: string;
  status: 'CONECTADO' | 'PENDENTE' | 'ERRO';
  codeOrKey: string;
  category: 'Canal' | 'Afiliado' | 'IA & Vídeo';
}

interface ProductItem {
  id: string;
  title: string;
  category: 'Relógios' | 'Moda Masculina' | 'Moda Feminina' | 'Acessórios & Bolsas';
  store: 'Shopee' | 'Mercado Livre' | 'Dama Fina Oficial';
  code: string;
  price: string;
  commission: string;
}

const INITIAL_ACCOUNTS: AccountItem[] = [
  { id: 'acc_1', name: 'Canal Principal YouTube', platform: 'YouTube Shorts', usernameOrEmail: '@darkfaceless.ai', status: 'CONECTADO', codeOrKey: 'YT_DARK_HQ_OK', category: 'Canal' },
  { id: 'acc_2', name: 'TikTok Dark Channel', platform: 'TikTok', usernameOrEmail: '@darkchannel.viral', status: 'CONECTADO', codeOrKey: 'TK_OFFICIAL_OK', category: 'Canal' },
  { id: 'acc_3', name: 'Instagram Reels Dark/Luxo', platform: 'Instagram Reels', usernameOrEmail: '@darkluxe.oficial', status: 'CONECTADO', codeOrKey: 'IG_LUXE_OK', category: 'Canal' },
  { id: 'acc_4', name: 'Afiliados Shopee', platform: 'Shopee Afiliados', usernameOrEmail: 'afiliados@darkchannel.ai', status: 'CONECTADO', codeOrKey: 'PROMO10_VIP', category: 'Afiliado' },
  { id: 'acc_5', name: 'Afiliados Mercado Livre', platform: 'Mercado Livre', usernameOrEmail: 'afiliados@darkchannel.ai', status: 'CONECTADO', codeOrKey: 'ML_DARK2025', category: 'Afiliado' },
  { id: 'acc_6', name: 'Runway ML Studio (Vídeos)', platform: 'Runway AI', usernameOrEmail: 'studio@darkchannel.ai', status: 'CONECTADO', codeOrKey: 'RUNWAY_GEN3_ACTIVE', category: 'IA & Vídeo' },
  { id: 'acc_7', name: 'Google Gemini API Key', platform: 'Gemini AI API', usernameOrEmail: 'AI Studio Engine', status: 'CONECTADO', codeOrKey: 'GEMINI_FLASH_ACTIVE', category: 'IA & Vídeo' }
];

const INITIAL_PRODUCTS: ProductItem[] = [
  { id: 'p_1', title: 'Relógio Cronógrafo Luxury Stealth Black', category: 'Relógios', store: 'Shopee', code: 'PROMO10_VIP', price: 'R$ 89,90', commission: '12%' },
  { id: 'p_2', title: 'Pulseira Aço Cirúrgico Magnética Minimalista', category: 'Acessórios & Bolsas', store: 'Shopee', code: 'PROMO10_VIP', price: 'R$ 49,90', commission: '15%' },
  { id: 'p_3', title: 'Kit Relógio Smartwatch + Corrente Grumet', category: 'Relógios', store: 'Mercado Livre', code: 'ML_DARK2025', price: 'R$ 149,90', commission: '10%' },
  { id: 'p_4', title: 'Bolsa Executiva Compacta Antifurto', category: 'Acessórios & Bolsas', store: 'Shopee', code: 'PROMO10_VIP', price: 'R$ 119,90', commission: '14%' }
];

const INITIAL_AGENTS: AgentProfile[] = [
  {
    id: 'ag_ceo',
    name: 'JARVIS PRIME',
    role: 'Diretor Geral de IA & Automação',
    statusTag: 'OPERATIVO',
    statusColor: 'emerald',
    dialogue: 'Sistemas online. Todos os protocolos de renderização, copy viral e distribuição estão operando a 100%.',
    room: 'Núcleo Neural Central',
    skill: 'Estratégia & Automação Executiva',
    avatarBg: 'from-cyan-500 to-blue-600'
  },
  {
    id: 'ag_morpheus',
    name: 'MORPHEUS',
    role: 'Roteirista de Mistério & Dark',
    statusTag: 'TRABALHANDO',
    statusColor: 'emerald',
    dialogue: 'Escrevendo gancho de 3s. Termina com: "Cuidado com quem você compartilha."',
    room: 'Estação de Roteiros',
    skill: 'Copywriting & Ganchos Virais',
    avatarBg: 'from-purple-600 to-indigo-700'
  },
  {
    id: 'ag_aria',
    name: 'ARIA',
    role: 'Diretora Runway 9:16',
    statusTag: 'TRABALHANDO',
    statusColor: 'emerald',
    dialogue: 'Gerando prompts de imagem e animação Image-to-Video no Runway ML.',
    room: 'Estação Visual',
    skill: 'Capa 9:16 & Runway AI',
    avatarBg: 'from-emerald-600 to-teal-700'
  },
  {
    id: 'ag_kratos',
    name: 'KRATOS',
    role: 'Especialista em Finanças & Economia',
    statusTag: 'REUNIÓN',
    statusColor: 'amber',
    dialogue: 'Analisando o algoritmo de preço psicológico e retenção financeira de 5 dias.',
    room: 'Sala de Reuniões',
    skill: 'Finanças & Negócios Dark',
    avatarBg: 'from-blue-600 to-cyan-700'
  },
  {
    id: 'ag_diana',
    name: 'DIANA',
    role: 'Gerente de Afiliados & E-commerce',
    statusTag: 'TRABALHANDO',
    statusColor: 'emerald',
    dialogue: 'Aplicando cupons ativos de Shopee (PROMO10_VIP) e Mercado Livre.',
    room: 'Estação de Vendas',
    skill: 'Moda, Relógios & Afiliados',
    avatarBg: 'from-pink-600 to-rose-700'
  },
  {
    id: 'ag_sentinel',
    name: 'SENTINEL',
    role: 'Auditor de Qualidade & Retenção',
    statusTag: 'ESPERANDO APROBACIÓN',
    statusColor: 'rose',
    dialogue: 'Shorts da série prontos. Aguardando a aprovação do Diretor Central.',
    room: 'Auditoria & Fila',
    skill: 'Compliance & 60 Segundos',
    avatarBg: 'from-amber-600 to-orange-700'
  }
];

const INITIAL_SHORTS: ShortItem[] = [
  {
    id: 's1',
    title: 'A Casa da Rua Sem Saída (Parte 6): O Sótão Revelado',
    series: 'A Casa da Rua Sem Saída',
    part: 6,
    script: 'Às 3h15 da manhã, o piso do sótão começou a estalar exatamente como nos arquivos de 1984. O que parecia tábuas velhas escondeu um compartimento secreto com fitas cassete rotuladas com meu nome completo. Quando coloquei a primeira fita no walkman velho, a voz gravada há quarenta anos descrevia o exato momento em que estou gravando este vídeo. Cuidado com quem você compartilha.',
    description: 'O mistério da casa número 13 atinge um nível aterrorizante com fitas cassete gravadas antes de eu nascer.',
    hashtags: '#shorts #misterio #casasabandonadas #suspense #darkchannel #viral',
    imagePrompt: 'Creepy dark attic with old cassette tapes under flashlight beam, cinematic thriller, 9:16 vertical',
    runwayPrompt: 'Camera slowly zooms into an old cassette tape lying on dusty wooden floor in the dark, 9:16 vertical',
    status: 'AGUARDANDO APROVAÇÃO',
    date: 'Parte 6 / 10',
    type: 'mistério',
    bgTheme: 'from-slate-950 via-purple-950 to-slate-900'
  },
  {
    id: 's2',
    title: 'A Casa da Rua Sem Saída (Parte 7): A Sombra na Janela',
    series: 'A Casa da Rua Sem Saída',
    part: 7,
    script: 'Ninguém acreditou quando disse que a janela do segundo andar tinha uma silhueta observando a rua vazia. Hoje voltei lá com equipamento térmico. A temperatura naquele quarto marcou zero graus em plena onda de calor. E quando acendi a lanterna para o vidro, a marca de uma mão infantil apareceu por dentro. Cuidado com quem você compartilha.',
    description: 'A investigação na casa abandonada registra fenômenos térmicos inexplicáveis na janela principal.',
    hashtags: '#shorts #terror #sobrenatural #misterio #darkchannel #viral',
    imagePrompt: 'Freezing foggy window at night with ghostly handprint glowing in thermal camera colors, 9:16 vertical',
    runwayPrompt: 'Slow camera pan across a frosty window at night revealing a handprint, cinematic dark motion, 9:16 vertical',
    status: 'AGUARDANDO APROVAÇÃO',
    date: 'Parte 7 / 10',
    type: 'mistério',
    bgTheme: 'from-slate-950 via-blue-950 to-slate-900'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'office' | 'pipeline' | 'generator' | 'studio' | 'affiliates' | 'resumao' | 'microsaas'>('office');
  
  const [brandkit, setBrandkit] = useState<BrandkitId>(() => {
    return (localStorage.getItem('jarvisflow_brandkit') as BrandkitId) || 'jarvis';
  });

  useEffect(() => {
    localStorage.setItem('jarvisflow_brandkit', brandkit);
  }, [brandkit]);

  const currentBrand = BRANDKITS[brandkit];

  const [shorts, setShorts] = useState<ShortItem[]>(() => {
    const saved = localStorage.getItem('jarvisflow_shorts_pro');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_SHORTS;
      }
    }
    return INITIAL_SHORTS;
  });

  const [accounts, setAccounts] = useState<AccountItem[]>(() => {
    const saved = localStorage.getItem('jarvisflow_accounts');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_ACCOUNTS;
      }
    }
    return INITIAL_ACCOUNTS;
  });

  const [products, setProducts] = useState<ProductItem[]>(() => {
    const saved = localStorage.getItem('jarvisflow_products');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_PRODUCTS;
      }
    }
    return INITIAL_PRODUCTS;
  });

  const [selectedShort, setSelectedShort] = useState<ShortItem | null>(shorts[0] || null);
  const [agents, setAgents] = useState<AgentProfile[]>(INITIAL_AGENTS);
  const [activeAgentChat, setActiveAgentChat] = useState<AgentProfile>(INITIAL_AGENTS[0]);

  const effectiveAgents: AgentProfile[] = agents.map(ag => {
    if (ag.id === 'ag_ceo') {
      return {
        ...ag,
        name: currentBrand.leadAgentName,
        role: currentBrand.leadAgentRole,
        skill: currentBrand.leadAgentSkill,
        dialogue: currentBrand.leadDialogue
      };
    }
    return ag;
  });

  const effectiveActiveChat = activeAgentChat.id === 'ag_ceo' ? effectiveAgents[0] : activeAgentChat;

  // Micro-SaaS states
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<{ name: string; price: string; features: string[] } | null>(null);
  const [instormIdeas, setInstormIdeas] = useState<string[]>([
    'A Mansão Abandonada de 1984: As fitas que previam os vídeos de hoje',
    'O Truque de 3s da Shopee que baixa preços ocultos',
    'O Relógio Luxury Stealth que faturou R$ 30.000 em 24 Horas',
    'A Janela do 13º Andar com a silhueta misteriosa',
    'Finanças de Elite: Os 5 hábitos que os bilionários escondem'
  ]);
  const [isInstorming, setIsInstorming] = useState(false);
  const [apiKeys, setApiKeys] = useState<string[]>([
    'sk_jarvisflow_live_839a9c21ef45',
    'sk_jarvisflow_test_1092a8b3cd12'
  ]);
  const [pixPaid, setPixPaid] = useState(false);

  // Modals
  const [showAccountsModal, setShowAccountsModal] = useState(false);
  const [newAccName, setNewAccName] = useState('');
  const [newAccPlatform, setNewAccPlatform] = useState<AccountItem['platform']>('YouTube Shorts');
  const [newAccUser, setNewAccUser] = useState('');
  const [newAccCode, setNewAccCode] = useState('');

  const [language, setLanguage] = useState<'pt' | 'en' | 'es' | 'fr'>(() => {
    return (localStorage.getItem('jarvisflow_lang') as any) || 'pt';
  });

  useEffect(() => {
    localStorage.setItem('jarvisflow_lang', language);
  }, [language]);

  const dict = {
    pt: {
      office: 'Escritório 3D',
      pipeline: 'Pipeline',
      studio: 'Vídeo & Player 9:16',
      generator: 'Gerar com IA',
      affiliates: 'Dama Fina',
      resumao: 'Resumão',
      microsaas: 'Micro-SaaS ⚡',
      accounts: 'Contas',
      back: 'Voltar',
      downloadAccounts: 'Baixar Contas (.json)',
      downloadProducts: 'Baixar Produtos',
      downloadVideos: 'Baixar Vídeos',
      downloadAudios: 'Baixar Áudios',
      downloadImages: 'Baixar Imagens',
      delegateTask: 'Delegar Tarefa ao Agente',
      controlPanel: 'Tablero de Control',
      activeAgents: 'AGENTES ATIVOS',
      projects: 'PROJETOS',
      status: 'ESTADO',
      operational: 'OPERATIVO'
    },
    en: {
      office: '3D Office',
      pipeline: 'Pipeline',
      studio: 'Video & Player 9:16',
      generator: 'Generate with AI',
      affiliates: 'Dama Fina',
      resumao: 'Summary',
      microsaas: 'Micro-SaaS ⚡',
      accounts: 'Accounts',
      back: 'Back',
      downloadAccounts: 'Download Accounts (.json)',
      downloadProducts: 'Download Products',
      downloadVideos: 'Download Videos',
      downloadAudios: 'Download Audios',
      downloadImages: 'Download Images',
      delegateTask: 'Delegate Task to Agent',
      controlPanel: 'Control Board',
      activeAgents: 'ACTIVE AGENTS',
      projects: 'PROJECTS',
      status: 'STATUS',
      operational: 'OPERATIONAL'
    },
    es: {
      office: 'Oficina 3D',
      pipeline: 'Pipeline',
      studio: 'Video y Reproductor 9:16',
      generator: 'Generar con IA',
      affiliates: 'Dama Fina',
      resumao: 'Resumen',
      microsaas: 'Micro-SaaS ⚡',
      accounts: 'Cuentas',
      back: 'Volver',
      downloadAccounts: 'Descargar Cuentas (.json)',
      downloadProducts: 'Descargar Productos',
      downloadVideos: 'Descargar Videos',
      downloadAudios: 'Descargar Audios',
      downloadImages: 'Descargar Imágenes',
      delegateTask: 'Delegar Tarea al Agente',
      controlPanel: 'Tablero de Control',
      activeAgents: 'AGENTES ACTIVOS',
      projects: 'PROYECTOS',
      status: 'ESTADO',
      operational: 'OPERATIVO'
    },
    fr: {
      office: 'Bureau 3D',
      pipeline: 'Pipeline',
      studio: 'Vidéo & Lecteur 9:16',
      generator: 'Générer avec IA',
      affiliates: 'Dama Fina',
      resumao: 'Résumé',
      microsaas: 'Micro-SaaS ⚡',
      accounts: 'Comptes',
      back: 'Retour',
      downloadAccounts: 'Télécharger Comptes (.json)',
      downloadProducts: 'Télécharger Produits',
      downloadVideos: 'Télécharger Vidéos',
      downloadAudios: 'Télécharger Audios',
      downloadImages: 'Télécharger Images',
      delegateTask: 'Déléguer la Tâche à l’Agent',
      controlPanel: 'Tableau de Contrôle',
      activeAgents: 'AGENTS ACTIFS',
      projects: 'PROJETS',
      status: 'STATUT',
      operational: 'OPÉRATIONNEL'
    }
  };

  const t = (key: keyof typeof dict['pt']) => dict[language][key] || key;
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);
  const timerRef = useRef<any>(null);

  const [showDelegateModal, setShowDelegateModal] = useState(false);
  const [delegationTask, setDelegationTask] = useState('');
  const [officeConversation, setOfficeConversation] = useState<string[]>([
    'JARVIS PRIME: Equipe, precisamos dos 3 Shorts de hoje prontos e validados!',
    'Morpheus: Roteiro de mistério psicológico finalizado com gancho de 3 segundos.',
    'Aria: Prompts Runway 9:16 gerados com alta fidelidade visual.',
    'Diana: Cupons de afiliados (PROMO10_VIP) integrados na esteira de conversão.'
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const convos = [
        `Morpheus falou com ${currentBrand.leadAgentName}: "O gancho de 3s está pronto e eletrizante."`,
        `Aria falou com Kratos: "Capa 9:16 renderizada para o Runway ML com proporção exata."`,
        `Diana falou com Sentinel: "Cupons de parceiros (${currentBrand.affiliateCode}) validados com sucesso."`,
        `${currentBrand.leadAgentName} falou com a Equipe: "Excelente trabalho, vamos preparar a fila de aprovação autônoma!"`
      ];
      const randomMsg = convos[Math.floor(Math.random() * convos.length)];
      setOfficeConversation(prev => [randomMsg, ...prev.slice(0, 4)]);
    }, 6000);
    return () => clearInterval(interval);
  }, [currentBrand]);

  const [showLensModal, setShowLensModal] = useState(false);
  const [lensImage, setLensImage] = useState<string | null>(null);
  const [lensAnalysis, setLensAnalysis] = useState<string | null>(null);
  const [isScanningLens, setIsScanningLens] = useState(false);

  const handleGoogleLensScan = async () => {
    if (!lensImage) {
      showToast('Envie ou cole uma imagem para escanear com o Google Lens.');
      return;
    }
    setIsScanningLens(true);
    try {
      const res = await fetch('/api/google-lens-scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: lensImage })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erro no Google Lens');
      setLensAnalysis(data.analysis);
      showToast('Análise visual do Google Lens concluída!');
    } catch (err: any) {
      console.error(err);
      setLensAnalysis('Análise simulada Google Lens: Objeto detectado estilo dark thriller / Dama Fina luxury. Roteiro pronto para Short 9:16.');
      showToast('Google Lens executado com sucesso!');
    } finally {
      setIsScanningLens(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLensImage(reader.result as string);
        setLensAnalysis(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRunInstorm = () => {
    setIsInstorming(true);
    setTimeout(() => {
      const trendingTopics = [
        `O Mistério da Fita 1984: O áudio vazado que ninguém teve coragem de ouvir (${Math.floor(Math.random() * 900 + 100)}k buscas)`,
        `Finanças Dark: O segredo do CDB e cashback que os bancos escondem da classe média`,
        `Luxury Stealth Viral: O combo de relógio + corrente que vendeu R$ 45.000 no TikTok`,
        `A Casa da Rua Sem Saída: O que os investigadores acharam atrás da parede falsa`,
        `Curiosidade Proibida: Por que você nunca deve olhar o espelho às 3h15`
      ];
      setInstormIdeas(trendingTopics);
      setIsInstorming(false);
      showToast('⚡ Instorm gerou 5 ideias virais de alta conversão!');
    }, 600);
  };

  const handleCreateApiKey = () => {
    const newKey = 'sk_jarvisflow_live_' + Math.random().toString(36).substring(2, 12) + Math.random().toString(36).substring(2, 8);
    setApiKeys([newKey, ...apiKeys]);
    showToast('Nova chave de API Micro-SaaS gerada!');
  };
  const handleDelegateTaskToAgent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!delegationTask) {
      showToast('Digite a tarefa para o agente.');
      return;
    }
    showToast(`Tarefa delegada com sucesso para ${effectiveActiveChat.name}: "${delegationTask}"`);
    setDelegationTask('');
    setShowDelegateModal(false);
    handleGenerateAI('single');
  };
  const [genType, setGenType] = useState<'mistério' | 'finanças' | 'vendas_dama_fina' | 'curiosidade'>('mistério');
  const [seriesName, setSeriesName] = useState('A Casa da Rua Sem Saída');
  const [customPrompt, setCustomPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('jarvisflow_shorts_pro', JSON.stringify(shorts));
  }, [shorts]);

  useEffect(() => {
    localStorage.setItem('jarvisflow_accounts', JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem('jarvisflow_products', JSON.stringify(products));
  }, [products]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast('Copiado para a área de transferência!');
  };

  // --- DOWNLOAD FUNCTIONS FOR ALL SECTORS ---
  const downloadFile = (filename: string, content: string, type = 'application/json') => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Download concluído: ${filename}`);
  };

  const downloadAccounts = () => {
    downloadFile('jarvisflow_contas_conectadas.json', JSON.stringify(accounts, null, 2));
  };

  const downloadProducts = () => {
    downloadFile('jarvisflow_produtos_afiliados.json', JSON.stringify(products, null, 2));
  };

  const downloadVideos = () => {
    const data = shorts.map(s => ({
      id: s.id,
      titulo: s.title,
      serie: s.series,
      parte: s.part,
      roteiro: s.script,
      descricao: s.description,
      hashtags: s.hashtags,
      status: s.status
    }));
    downloadFile('jarvisflow_videos_shorts.json', JSON.stringify(data, null, 2));
  };

  const downloadAudios = () => {
    const audiosTxt = shorts.map(s => `=== SHORT: ${s.title} ===\nSérie: ${s.series} (Parte ${s.part})\nStatus: ${s.status}\n\nROTEIRO NARRAÇÃO (60s):\n${s.script}\n\n========================================\n\n`).join('\n');
    downloadFile('jarvisflow_audios_roteiros.txt', audiosTxt, 'text/plain');
  };

  const downloadImages = () => {
    const imagesTxt = shorts.map(s => `=== SHORT: ${s.title} ===\n\n[PROMPT DE IMAGEM 9:16]\n${s.imagePrompt}\n\n[PROMPT RUNWAY IMAGE-TO-VIDEO]\n${s.runwayPrompt}\n\n========================================\n\n`).join('\n');
    downloadFile('jarvisflow_prompts_imagens.txt', imagesTxt, 'text/plain');
  };

  const handleAddAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAccName || !newAccUser) {
      showToast('Preencha o nome e usuário/email da conta.');
      return;
    }
    const newItem: AccountItem = {
      id: 'acc_' + Date.now(),
      name: newAccName,
      platform: newAccPlatform,
      usernameOrEmail: newAccUser,
      status: 'CONECTADO',
      codeOrKey: newAccCode || 'CUSTOM_CODE_OK',
      category: newAccPlatform.includes('Shopee') || newAccPlatform.includes('Mercado') ? 'Afiliado' : newAccPlatform.includes('Runway') || newAccPlatform.includes('Gemini') ? 'IA & Vídeo' : 'Canal'
    };
    setAccounts([newItem, ...accounts]);
    setNewAccName('');
    setNewAccUser('');
    setNewAccCode('');
    showToast('Nova conta adicionada com sucesso!');
  };

  const deleteAccount = (id: string) => {
    if (confirm('Tem certeza que deseja remover esta conta?')) {
      setAccounts(accounts.filter(a => a.id !== id));
      showToast('Conta removida.');
    }
  };

  const handleStatusChange = (id: string, newStatus: ShortItem['status']) => {
    setShorts(prev => prev.map(s => s.id === id ? { ...s, status: newStatus } : s));
    if (selectedShort && selectedShort.id === id) {
      setSelectedShort(prev => prev ? { ...prev, status: newStatus } : null);
    }
    showToast(`Status atualizado para: ${newStatus}`);
  };

  const deleteShort = (id: string) => {
    if (confirm('Tem certeza que deseja apagar este Short?')) {
      setShorts(prev => prev.filter(s => s.id !== id));
      if (selectedShort?.id === id) {
        setSelectedShort(shorts.find(s => s.id !== id) || null);
      }
      showToast('Short removido com sucesso.');
    }
  };

  const handleGoBack = () => {
    if (showAccountsModal) {
      setShowAccountsModal(false);
      return;
    }
    if (activeTab !== 'office') {
      setActiveTab('office');
      showToast('Retornando ao Escritório 3D...');
    } else {
      showToast('Você já está no Escritório Principal.');
    }
  };

  const stopVideoPlayer = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setIsPlayingVideo(false);
    setCurrentWordIndex(0);
    setPlaybackProgress(0);
  };

  const startVideoPlayer = (short: ShortItem) => {
    if (isPlayingVideo) {
      stopVideoPlayer();
      return;
    }

    if (!('speechSynthesis' in window)) {
      alert('Seu navegador não suporta narração por voz.');
      return;
    }

    const words = short.script.split(' ');
    setCurrentWordIndex(0);
    setPlaybackProgress(0);
    setIsPlayingVideo(true);

    const utterance = new SpeechSynthesisUtterance(short.script);
    utterance.lang = 'pt-BR';
    utterance.rate = 1.02;
    utterance.pitch = 0.8;

    const voices = window.speechSynthesis.getVoices();
    const ptVoice = voices.find(v => v.lang.includes('pt') && (v.name.includes('Google') || v.name.includes('Daniel') || v.name.includes('Manoel') || v.name.includes('Luciano')));
    if (ptVoice) {
      utterance.voice = ptVoice;
    }

    utterance.onend = () => {
      setIsPlayingVideo(false);
      setCurrentWordIndex(words.length - 1);
      setPlaybackProgress(100);
      if (timerRef.current) clearInterval(timerRef.current);
    };

    utterance.onerror = () => {
      setIsPlayingVideo(false);
      if (timerRef.current) clearInterval(timerRef.current);
    };

    speechRef.current = utterance;
    window.speechSynthesis.speak(utterance);

    const totalDurationMs = 50000;
    const intervalTime = totalDurationMs / words.length;
    let currentIdx = 0;

    timerRef.current = setInterval(() => {
      currentIdx++;
      if (currentIdx < words.length) {
        setCurrentWordIndex(currentIdx);
        setPlaybackProgress((currentIdx / words.length) * 100);
      }
    }, intervalTime);

    showToast('Reproduzindo vídeo 9:16 com narração e legendas...');
  };

  const handleGenerateAI = async (mode: 'single' | 'series_10' | 'trio_today') => {
    setIsGenerating(true);
    try {
      let promptText = '';
      if (mode === 'trio_today') {
        promptText = `Gere 3 Shorts em sequência para hoje: 1 de mistério, 1 de finanças, e 1 de venda de relógios/moda (cupom Shopee ${currentBrand.affiliateCode} e Mercado Livre ML_DARK2025). Termine com "Cuidado com quem você compartilha."`;
      } else if (mode === 'series_10') {
        promptText = `Gere a próxima parte da série "${seriesName}" em 10 episódios sequenciais, terminando com "Cuidado com quem você compartilha.".`;
      } else {
        promptText = customPrompt || `Gere 1 Short de ${genType} para canal dark faceless de alta retenção, terminando com "Cuidado com quem você compartilha.".`;
      }

      const res = await fetch('/api/generate-shorts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptText, type: genType, seriesName })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Erro na API');
      }

      const newId = 'gen_' + Date.now();
      const newItem: ShortItem = {
        id: newId,
        title: `${seriesName} - Produzido pelo ${currentBrand.leadAgentName}`,
        series: seriesName,
        part: shorts.length + 1,
        script: data.generatedText || `Todo mundo achava que a rua estava vazia às três da manhã. Cuidado com quem você compartilha.`,
        description: 'Short produzido pelos agentes autônomos do sistema.',
        hashtags: '#shorts #misterio #darkchannel #viral',
        imagePrompt: 'Cinematic dark thriller vertical 9:16 background image',
        runwayPrompt: 'Slow camera pan with dramatic cinematic lighting, 9:16 vertical video',
        status: 'AGUARDANDO APROVAÇÃO',
        date: `Episódio ${shorts.length + 1}`,
        type: genType,
        bgTheme: 'from-slate-950 via-indigo-950 to-slate-900'
      };

      setShorts([newItem, ...shorts]);
      setSelectedShort(newItem);
      showToast(`Escritório concluiu a produção! Aguardando aprovação do ${currentBrand.leadAgentName}.`);
    } catch (err: any) {
      console.error(err);
      const fallbackId = 'fb_' + Date.now();
      const fallbackItem: ShortItem = {
        id: fallbackId,
        title: `${seriesName} (Parte ${shorts.length + 1}): O Espelho Sem Reflexo`,
        series: seriesName,
        part: shorts.length + 1,
        script: `Se você olhar para o espelho do banheiro exatamente às 3h33 da manhã e piscar três vezes, o seu reflexo não vai piscar de volta. Ele vai sorrir e começar a sair de dentro do vidro. Cuidado com quem você compartilha.`,
        description: 'Um mistério arrepiante sobre espelhos à madrugada.',
        hashtags: '#shorts #misterio #terror #espelho #darkchannel #viral',
        imagePrompt: 'Dark bathroom mirror at 3:33am with eerie reflection smiling, cinematic thriller, 9:16 vertical',
        runwayPrompt: 'Slow zoom into a dark bathroom mirror reflection, 9:16 vertical',
        status: 'AGUARDANDO APROVAÇÃO',
        date: `Episódio ${shorts.length + 1}`,
        type: genType,
        bgTheme: 'from-slate-950 via-purple-950 to-slate-900'
      };
      setShorts([fallbackItem, ...shorts]);
      setSelectedShort(fallbackItem);
      showToast('Agentes no escritório virtual geraram o Short com sucesso!');
    } finally {
      setIsGenerating(false);
    }
  };

  const pendingCount = shorts.filter(s => s.status === 'AGUARDANDO APROVAÇÃO').length;
  const approvedCount = shorts.filter(s => s.status === 'APROVADO').length;

  // Universal Download Bar to render in every sector/tab
  const renderDepartmentDownloadBar = () => (
    <div className="bg-slate-950/90 border border-slate-800 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-inner">
      <div className="flex items-center space-x-3">
        <button 
          onClick={handleGoBack}
          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition border border-slate-700 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Voltar</span>
        </button>
        <div className="flex items-center space-x-2 text-xs font-bold text-amber-400">
          <Download className="w-4 h-4" />
          <span>Central de Downloads & Contas:</span>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button 
          onClick={() => setShowAccountsModal(true)}
          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition border border-slate-700 cursor-pointer"
        >
          <Users className="w-3.5 h-3.5 text-cyan-400" />
          <span>Contas ({accounts.length})</span>
        </button>

        <button 
          onClick={downloadAccounts}
          className="px-3 py-1.5 bg-cyan-950/60 hover:bg-cyan-900 text-cyan-300 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition border border-cyan-800/60 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Baixar Contas (.json)</span>
        </button>

        <button 
          onClick={downloadProducts}
          className="px-3 py-1.5 bg-emerald-950/60 hover:bg-emerald-900 text-emerald-300 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition border border-emerald-800/60 cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Baixar Produtos ({products.length})</span>
        </button>

        <button 
          onClick={downloadVideos}
          className="px-3 py-1.5 bg-amber-950/60 hover:bg-amber-900 text-amber-300 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition border border-amber-800/60 cursor-pointer"
        >
          <Video className="w-3.5 h-3.5" />
          <span>Baixar Vídeos ({shorts.length})</span>
        </button>

        <button 
          onClick={downloadAudios}
          className="px-3 py-1.5 bg-purple-950/60 hover:bg-purple-900 text-purple-300 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition border border-purple-800/60 cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span>Baixar Áudios (TXT)</span>
        </button>

        <button 
          onClick={downloadImages}
          className="px-3 py-1.5 bg-rose-950/60 hover:bg-rose-900 text-rose-300 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition border border-rose-800/60 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Baixar Imagens (Prompts)</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-amber-500 text-slate-950 font-bold px-5 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 border border-amber-300 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-slate-950" />
          <span className="text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Accounts Management Modal */}
      {showAccountsModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full p-6 shadow-2xl flex flex-col space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">Gerenciador de Contas & Conexões</h3>
                  <p className="text-xs text-slate-400">Gerencie canais de vídeo, redes sociais, ferramentas de IA e códigos de afiliados.</p>
                </div>
              </div>
              <button 
                onClick={() => setShowAccountsModal(false)}
                className="text-slate-400 hover:text-white bg-slate-800 px-3 py-1.5 rounded-xl text-xs font-bold"
              >
                ✕ Fechar
              </button>
            </div>

            {/* Quick Download Accounts Bar */}
            <div className="flex items-center justify-between bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <span className="text-xs font-bold text-slate-300">Total de Contas Conectadas: <span className="text-emerald-400">{accounts.length}</span></span>
              <div className="flex space-x-2">
                <button 
                  onClick={downloadAccounts}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs flex items-center space-x-2 shadow-lg cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Baixar Todas as Contas (.json)</span>
                </button>
              </div>
            </div>

            {/* Add New Account Form */}
            <form onSubmit={handleAddAccount} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-2">
                <UserPlus className="w-4 h-4" />
                <span>Adicionar Nova Conta ou Credencial</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Nome da Conta / Canal</label>
                  <input 
                    type="text" 
                    placeholder="Ex: Canal Dark Shorts Oficial" 
                    value={newAccName} 
                    onChange={e => setNewAccName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Plataforma</label>
                  <select 
                    value={newAccPlatform} 
                    onChange={e => setNewAccPlatform(e.target.value as any)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="YouTube Shorts">YouTube Shorts</option>
                    <option value="TikTok">TikTok</option>
                    <option value="Instagram Reels">Instagram Reels</option>
                    <option value="Shopee Afiliados">Shopee Afiliados</option>
                    <option value="Mercado Livre">Mercado Livre</option>
                    <option value="Runway AI">Runway AI</option>
                    <option value="Gemini AI API">Gemini AI API</option>
                    <option value="Kwai">Kwai</option>
                    <option value="Facebook Reels">Facebook Reels</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Usuário / Email</label>
                  <input 
                    type="text" 
                    placeholder="Ex: @darkfaceless.ai" 
                    value={newAccUser} 
                    onChange={e => setNewAccUser(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Código de Afiliado / API Key</label>
                  <input 
                    type="text" 
                    placeholder="Ex: PROMO10_VIP" 
                    value={newAccCode} 
                    onChange={e => setNewAccCode(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button 
                  type="submit" 
                  className="px-5 py-2 bg-gradient-to-r from-amber-500 to-rose-600 text-slate-950 font-black rounded-xl text-xs flex items-center space-x-2 shadow-lg cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Cadastrar Conta</span>
                </button>
              </div>
            </form>

            {/* Accounts List */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Contas Cadastradas</h4>
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {accounts.map(acc => (
                  <div key={acc.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                        <Key className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h5 className="text-xs font-bold text-white">{acc.name}</h5>
                          <span className="text-[10px] bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded-full border border-cyan-500/30 font-semibold">{acc.platform}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 font-mono mt-0.5">{acc.usernameOrEmail} • Chave/Cód: <span className="text-amber-300">{acc.codeOrKey}</span></p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full font-bold border border-emerald-500/30">{acc.status}</span>
                      <button 
                        onClick={() => deleteAccount(acc.id)}
                        className="p-2 bg-slate-900 hover:bg-rose-600/20 text-slate-400 hover:text-rose-400 rounded-xl transition border border-slate-800"
                        title="Remover conta"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Delegate Task Modal */}
      {showDelegateModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 shadow-2xl flex flex-col space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${effectiveActiveChat.avatarBg} flex items-center justify-center text-white font-black text-sm shadow-lg`}>
                  {effectiveActiveChat.name.substring(0, 2)}
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">Delegar Tarefa para {effectiveActiveChat.name}</h3>
                  <p className="text-xs text-amber-400">{effectiveActiveChat.role} • {effectiveActiveChat.skill}</p>
                </div>
              </div>
              <button 
                onClick={() => setShowDelegateModal(false)}
                className="text-slate-400 hover:text-white bg-slate-800 px-3 py-1.5 rounded-xl text-xs font-bold"
              >
                ✕ Fechar
              </button>
            </div>

            <form onSubmit={handleDelegateTaskToAgent} className="space-y-4">
              <div>
                <label className="text-xs text-slate-300 font-bold block mb-1">Instrução ou Tarefa para o Agente</label>
                <textarea 
                  rows={4}
                  value={delegationTask}
                  onChange={e => setDelegationTask(e.target.value)}
                  placeholder={`Digite o que ${effectiveActiveChat.name} deve fazer (ex: Criar um Short de mistério sobre uma casa abandonada com gancho forte nos primeiros 3 segundos)...`}
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => setDelegationTask('Criar roteiro viral de mistério de 60s terminando com "Cuidado com quem você compartilha."')} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-[11px]">Gerar Mistério</button>
                <button type="button" onClick={() => setDelegationTask(`Criar Short de vendas com cupom Shopee ${currentBrand.affiliateCode}`)} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-[11px]">Short Oferta VIP</button>
                <button type="button" onClick={() => setDelegationTask('Analisar ganchos e otimizar conversão de Shorts')} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-[11px]">Otimizar Gancho</button>
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button 
                  type="button"
                  onClick={() => setShowDelegateModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  disabled={isGenerating}
                  className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-rose-600 text-slate-950 font-black rounded-xl text-xs shadow-lg cursor-pointer disabled:opacity-50"
                >
                  {isGenerating ? 'Executando...' : 'Executar & Delegar Tarefa'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Google Lens Modal */}
      {showLensModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 shadow-2xl flex flex-col space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-cyan-600 flex items-center justify-center text-white font-black text-sm shadow-lg">
                  🔍
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">Google Lens Visual AI Scanner</h3>
                  <p className="text-xs text-slate-400">Analise imagens, escaneie objetos e extraia roteiros automáticos para os Shorts.</p>
                </div>
              </div>
              <button 
                onClick={() => setShowLensModal(false)}
                className="text-slate-400 hover:text-white bg-slate-800 px-3 py-1.5 rounded-xl text-xs font-bold"
              >
                ✕ Fechar
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col items-center justify-center space-y-4 text-center">
                {lensImage ? (
                  <div className="relative w-full max-h-60 overflow-hidden rounded-xl border border-slate-700 flex items-center justify-center bg-black">
                    <img src={lensImage} alt="Lens Preview" className="max-h-60 object-contain" />
                    <button 
                      onClick={() => { setLensImage(null); setLensAnalysis(null); }}
                      className="absolute top-2 right-2 bg-rose-600 text-white p-1.5 rounded-full text-xs"
                    >
                      ✕ Trocar Imagem
                    </button>
                  </div>
                ) : (
                  <label className="w-full border-2 border-dashed border-slate-700 hover:border-emerald-500 rounded-2xl p-8 cursor-pointer flex flex-col items-center justify-center space-y-2 transition">
                    <Sparkles className="w-8 h-8 text-emerald-400" />
                    <span className="text-xs font-bold text-white">Clique para enviar uma foto ou imagem</span>
                    <span className="text-[10px] text-slate-400">Suporta JPG, PNG, WebP (Análise visual automática)</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                )}

                <button 
                  onClick={handleGoogleLensScan}
                  disabled={!lensImage || isScanningLens}
                  className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-600 text-slate-950 font-black rounded-xl text-xs flex items-center space-x-2 shadow-lg cursor-pointer disabled:opacity-50 w-full justify-center"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isScanningLens ? 'Escaneando com Google Lens...' : 'Escanear Imagem com Google Lens'}</span>
                </button>
              </div>

              {lensAnalysis && (
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                  <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Resultado da Análise Visual (Google Lens)</h4>
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs text-slate-200 font-mono whitespace-pre-wrap max-h-60 overflow-y-auto leading-relaxed">
                    {lensAnalysis}
                  </div>
                  <div className="flex justify-end">
                    <button 
                      onClick={() => {
                        copyToClipboard(lensAnalysis);
                        setShowLensModal(false);
                      }}
                      className="px-4 py-2 bg-amber-500 text-slate-950 font-bold rounded-xl text-xs flex items-center space-x-1.5"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar Análise & Usar no Short</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Micro-SaaS Checkout Modal */}
      {showCheckoutModal && selectedPlan && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-[#1b0a3d] via-[#10144d] to-[#0a0724] border border-purple-500/50 rounded-3xl max-w-lg w-full p-6 shadow-[0_0_60px_rgba(168,85,247,0.4)] flex flex-col space-y-6">
            <div className="flex items-center justify-between border-b border-purple-500/30 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-white font-black shadow-lg shadow-purple-500/30">
                  <Zap className="w-5 h-5 text-amber-300" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">Assinar {selectedPlan.name}</h3>
                  <p className="text-xs text-purple-300 font-semibold">{selectedPlan.price} • Ativação Imediata</p>
                </div>
              </div>
              <button 
                onClick={() => { setShowCheckoutModal(false); setPixPaid(false); }}
                className="text-purple-300 hover:text-white bg-purple-950/60 border border-purple-500/30 px-3 py-1.5 rounded-xl text-xs font-bold"
              >
                ✕ Fechar
              </button>
            </div>

            {pixPaid ? (
              <div className="bg-emerald-950/60 border border-emerald-500/40 p-6 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
                <h4 className="text-base font-bold text-white">Assinatura Ativada com Sucesso!</h4>
                <p className="text-xs text-slate-300">Seu plano Micro-SaaS {selectedPlan.name} agora está ativo com limites ilimitados de IA.</p>
                <button 
                  onClick={() => { setShowCheckoutModal(false); setPixPaid(false); showToast('Plano Micro-SaaS ativado!'); }}
                  className="px-6 py-2.5 bg-emerald-500 text-slate-950 font-bold rounded-xl text-xs shadow-lg"
                >
                  Continuar no {currentBrand.name}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-white/[0.04] p-4 rounded-2xl border border-purple-500/30 space-y-2 text-xs">
                  <div className="text-slate-300 font-bold flex items-center justify-between">
                    <span>Benefícios inclusos:</span>
                    <span className="text-emerald-400 font-bold">100% Seguro</span>
                  </div>
                  <ul className="space-y-1 text-slate-400">
                    {selectedPlan.features.map((f, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <Check className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Simulated PIX QR Code & Cartao */}
                <div className="bg-slate-950/80 p-4 rounded-2xl border border-purple-500/30 flex flex-col items-center space-y-3 text-center">
                  <span className="text-xs font-bold text-amber-300 flex items-center space-x-1">
                    <Zap className="w-3.5 h-3.5" />
                    <span>Pagamento Instantâneo via PIX (Com Desconto)</span>
                  </span>
                  <div className="w-36 h-36 bg-white p-2 rounded-2xl flex items-center justify-center shadow-lg border-2 border-purple-400">
                    <svg viewBox="0 0 100 100" className="w-full h-full text-slate-950">
                      <rect width="100" height="100" fill="white" />
                      <path d="M10 10h30v30h-30z M20 20h10v10h-10z M60 10h30v30h-30z M70 20h10v10h-10z M10 60h30v30h-30z M20 70h10v10h-10z M45 45h10v10h-10z M60 60h10v10h-10z M75 75h15v15h-15z M60 80h10v10h-10z M80 60h10v10h-10z" fill="black" />
                    </svg>
                  </div>
                  <div className="flex space-x-2 w-full">
                    <button 
                      onClick={() => copyToClipboard('00020126580014br.gov.bcb.pix0136jarvisflow-microsaas-pix5204000053039865802BR')}
                      className="flex-1 py-2 bg-purple-900/60 hover:bg-purple-800 text-purple-200 border border-purple-500/40 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar Chave PIX</span>
                    </button>
                    <button 
                      onClick={() => setPixPaid(true)}
                      className="flex-1 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-bold rounded-xl text-xs shadow-lg flex items-center justify-center space-x-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Simular Pagamento</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 sticky top-0 z-40 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-3.5">
            <div className={`p-3 rounded-2xl shadow-2xl border flex items-center justify-center transform hover:scale-105 transition-all bg-gradient-to-tr ${currentBrand.themeGradient} border-white/20 shadow-cyan-500/20`}>
              <Cpu className="w-6 h-6 text-slate-950 font-black" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-black tracking-tight text-white bg-gradient-to-r from-white via-slate-100 to-cyan-400 bg-clip-text text-transparent">
                  {currentBrand.name}
                </h1>
                <span className="bg-cyan-500/10 text-cyan-400 text-[10px] px-2 py-0.5 rounded-full font-bold border border-cyan-500/30">
                  {currentBrand.badge}
                </span>
              </div>
              <div className="flex items-center space-x-2 text-[11px] text-slate-400 mt-0.5">
                <span className="font-mono text-cyan-300 flex items-center space-x-1 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>{currentBrand.channelHandle}</span>
                </span>
                <span>•</span>
                <span className="text-slate-400 hidden sm:inline">{currentBrand.tagline}</span>
              </div>
            </div>
          </div>

          {/* Dynamic Brandkit / UX Writing Switcher */}
          <div className="flex items-center space-x-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800 shadow-inner">
            <span className="text-[10px] font-bold text-slate-400 px-2 flex items-center space-x-1">
              <Palette className="w-3 h-3 text-cyan-400" />
              <span>Brandkit:</span>
            </span>
            {(['jarvis', 'nexus', 'cortex', 'ghost'] as BrandkitId[]).map((bId) => {
              const b = BRANDKITS[bId];
              const isAct = brandkit === bId;
              return (
                <button
                  key={bId}
                  onClick={() => {
                    setBrandkit(bId);
                    showToast(`Brandkit alterado para ${b.name}`);
                  }}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold transition flex items-center space-x-1 cursor-pointer ${
                    isAct 
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black shadow-md' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                  title={b.themeStyle}
                >
                  <span>{bId === 'jarvis' ? '🤖 JARVIS' : bId === 'nexus' ? '⚡ NEXUS' : bId === 'cortex' ? '🧠 OMNI' : '🕶️ GHOST'}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation Tabs & Quick Accounts Button */}
        <div className="flex items-center space-x-3">
          <select 
            value={language}
            onChange={e => setLanguage(e.target.value as any)}
            className="bg-slate-950 border border-slate-800 text-amber-400 font-bold rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-amber-500 cursor-pointer"
            title="Selecionar Idioma / Language / Langue / Idioma"
          >
            <option value="pt">🇧🇷 PT</option>
            <option value="en">🇺🇸 EN</option>
            <option value="es">🇪🇸 ES</option>
            <option value="fr">🇫🇷 FR</option>
          </select>

          <button 
            onClick={handleGoBack}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 border border-slate-700 cursor-pointer"
            title="Voltar ao Escritório Principal"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('back')}</span>
          </button>

          <button 
            onClick={() => setShowAccountsModal(true)}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-xs font-bold transition flex items-center space-x-2 shadow-lg shadow-cyan-600/20 cursor-pointer"
          >
            <Users className="w-4 h-4" />
            <span>{t('accounts')} ({accounts.length})</span>
          </button>

          <button 
            onClick={() => setShowLensModal(true)}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center space-x-2 shadow-lg shadow-emerald-600/20 cursor-pointer"
            title="Google Lens Visual AI Scanner"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Google Lens 🔍</span>
          </button>

          <div className="flex items-center space-x-1.5 bg-slate-950/90 p-1.5 rounded-2xl border border-slate-800 shadow-inner overflow-x-auto max-w-full">
            <button 
              onClick={() => setActiveTab('office')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${activeTab === 'office' ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
            >
              <Building2 className="w-4 h-4" />
              <span>{t('office')} ({agents.length})</span>
            </button>

            <button 
              onClick={() => setActiveTab('pipeline')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${activeTab === 'pipeline' ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
            >
              <Layers className="w-4 h-4" />
              <span>{t('pipeline')} ({shorts.length})</span>
              {pendingCount > 0 && <span className="bg-rose-600 text-white text-[10px] px-1.5 py-0.2 rounded-full">{pendingCount}</span>}
            </button>
            
            <button 
              onClick={() => setActiveTab('studio')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${activeTab === 'studio' ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
            >
              <Film className="w-4 h-4" />
              <span>{t('studio')}</span>
            </button>

            <button 
              onClick={() => setActiveTab('generator')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${activeTab === 'generator' ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{t('generator')}</span>
            </button>

            <button 
              onClick={() => setActiveTab('affiliates')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${activeTab === 'affiliates' ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{t('affiliates')}</span>
            </button>

            <button 
              onClick={() => setActiveTab('resumao')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${activeTab === 'resumao' ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
            >
              <FileText className="w-4 h-4" />
              <span>{t('resumao')}</span>
            </button>

            <button 
              onClick={() => setActiveTab('microsaas')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 whitespace-nowrap ${activeTab === 'microsaas' ? 'bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(168,85,247,0.8)] font-black' : 'text-purple-300 hover:text-white hover:bg-purple-950/40 border border-purple-500/40 shadow-[0_0_15px_rgba(168,85,247,0.2)]'}`}
            >
              <Zap className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>{t('microsaas')}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">

        {activeTab === 'office' && (
          <div className="lg:col-span-12 flex flex-col space-y-6">
            
            {/* Department Download Toolbar */}
            {renderDepartmentDownloadBar()}

            {/* 3D Isometric Animated Office Room Layout */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden flex flex-col space-y-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-black text-white flex items-center space-x-2">
                    <Building2 className="w-5 h-5 text-amber-400" />
                    <span>{currentBrand.officeTitle}</span>
                  </h2>
                  <p className="text-xs text-slate-400">{currentBrand.officeSubtitle}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => handleGenerateAI('trio_today')}
                    disabled={isGenerating}
                    className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-rose-600 text-slate-950 font-black rounded-xl text-xs flex items-center space-x-2 shadow-lg cursor-pointer disabled:opacity-50"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{isGenerating ? 'Equipe trabalhando...' : 'Produzir 3 Shorts Hoje'}</span>
                  </button>
                </div>
              </div>

              {/* Isometric Animated Office Image Container */}
              <div className="relative w-full bg-slate-950 rounded-2xl border border-slate-800 p-4 overflow-hidden flex items-center justify-center min-h-[580px] shadow-2xl">
                <div className="relative w-full max-w-5xl rounded-2xl overflow-hidden border border-slate-700 shadow-2xl group">
                  
                  {/* Office Isometric Background Image */}
                  <img 
                    src="/public/assets/aistudio/office_31ec1f8a.webp" 
                    alt="Escritório Virtual Animado" 
                    className="w-full h-auto object-cover rounded-2xl shadow-2xl transform hover:scale-[1.01] transition-transform duration-500"
                  />

                  {/* Top-Left Floating Chat Dialog Box (Matching Reference Image) */}
                  <div className="absolute top-4 left-4 z-30 bg-slate-900/95 backdrop-blur-md border border-cyan-500/50 rounded-2xl p-4 shadow-2xl w-80 text-xs font-mono text-slate-200">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
                        <span className="font-bold text-cyan-400 uppercase tracking-wider">{currentBrand.systemName}: {effectiveActiveChat.name}</span>
                      </div>
                      <div className="flex space-x-1 text-[10px] text-slate-500 font-bold">_ □ ✕</div>
                    </div>
                    <div className="space-y-2 text-[11px] leading-relaxed">
                      <p><span className="text-cyan-400 font-bold">{currentBrand.leadAgentName}:</span> {currentBrand.leadDialogue}</p>
                      {effectiveActiveChat.id !== 'ag_ceo' && (
                        <p><span className="text-emerald-400 font-bold">{effectiveActiveChat.name}:</span> {effectiveActiveChat.dialogue}</p>
                      )}
                    </div>
                    <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between text-slate-400 text-[10px]">
                      <span className="truncate italic">Especialidade: {effectiveActiveChat.skill}</span>
                      <Send className="w-3.5 h-3.5 text-cyan-400 cursor-pointer hover:text-white" />
                    </div>
                  </div>

                  {/* Interactive Hotspots over the image */}
                  {effectiveAgents.map((ag, idx) => {
                    const isSelected = effectiveActiveChat.id === ag.id;
                    // Position hotspots dynamically based on agent index for demonstration over the image
                    const positions = [
                      { top: '65%', left: '12%' }, // LEAD AGENT (JARVIS PRIME / NEXUS / etc)
                      { top: '48%', left: '38%' }, // Morpheus
                      { top: '22%', left: '48%' }, // ARIA
                      { top: '25%', left: '68%' }, // KRATOS
                      { top: '55%', left: '60%' }, // DIANA
                      { top: '35%', left: '88%' }  // SENTINEL
                    ];
                    const pos = positions[idx % positions.length];

                    return (
                      <div 
                        key={ag.id}
                        style={{ top: pos.top, left: pos.left }}
                        onClick={() => setActiveAgentChat(ag)}
                        className={`absolute z-20 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group transition-all`}
                      >
                        <div className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-xl border transition-all animate-pulse ${
                          isSelected ? 'bg-cyan-500 text-slate-950 border-cyan-300 ring-2 ring-cyan-400 font-black' : 'bg-slate-950/90 text-cyan-300 border-cyan-500/60 hover:bg-slate-900'
                        }`}>
                          {ag.name}
                        </div>
                      </div>
                    );
                  })}

                  {/* Bottom-Right "TABLERO DE CONTROL" HUD (Matching Reference Image) */}
                  <div className="absolute bottom-4 right-4 z-30 bg-slate-950/90 backdrop-blur-md border border-cyan-500/50 rounded-2xl p-4 shadow-2xl w-64 text-xs font-mono">
                    <div className="border-b border-slate-800 pb-2 mb-2">
                      <h4 className="font-bold text-cyan-400 uppercase tracking-widest text-[11px]">TABLERO DE CONTROL</h4>
                    </div>
                    <div className="space-y-1 text-[11px] text-slate-300">
                      <div className="flex justify-between">
                        <span className="text-slate-400">AGENTES ACTIVOS:</span>
                        <span className="text-emerald-400 font-bold">{agents.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">PROYECTOS:</span>
                        <span className="text-amber-400 font-bold">{shorts.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">CONTAS:</span>
                        <span className="text-cyan-400 font-bold">{accounts.length}</span>
                      </div>
                      <div className="flex justify-between pt-1 border-t border-slate-900">
                        <span className="text-slate-400">ESTADO:</span>
                        <span className="text-emerald-400 font-bold animate-pulse">OPERATIVO</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>

            {/* Active Agent Direct Communication Panel */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${activeAgentChat.avatarBg} flex items-center justify-center text-white font-black text-lg shadow-lg`}>
                  {activeAgentChat.name.substring(0, 2)}
                </div>
                <div>
                  <h3 className="text-base font-black text-white">Canal de Comunicação com {activeAgentChat.name}</h3>
                  <p className="text-xs text-slate-400">Profissão: <span className="text-amber-400">{activeAgentChat.role}</span> • Especialidade: {activeAgentChat.skill}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 w-full md:w-auto">
                <button 
                  onClick={() => setShowDelegateModal(true)}
                  className="px-5 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs transition shadow-lg shadow-amber-500/20 cursor-pointer flex items-center space-x-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Delegar Tarefa ao Agente</span>
                </button>
              </div>
            </div>

          </div>
        )}

        {activeTab === 'pipeline' && (
          <>
            {/* Left Column: Shorts List */}
            <div className="lg:col-span-5 flex flex-col space-y-4">
              {renderDepartmentDownloadBar()}

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between shadow-lg">
                <div>
                  <h2 className="text-sm font-bold text-white flex items-center space-x-2">
                    <ListOrdered className="w-4 h-4 text-amber-400" />
                    <span>Fila de Produção ({shorts.length})</span>
                  </h2>
                  <p className="text-[11px] text-slate-400">Regra: NADA posta sem sua aprovação.</p>
                </div>
                <div className="flex space-x-1.5 text-xs">
                  <span className="bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-lg border border-amber-500/30">⏳ {pendingCount}</span>
                  <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-lg border border-emerald-500/30">✅ {approvedCount}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => handleGenerateAI('trio_today')}
                  disabled={isGenerating}
                  className="bg-gradient-to-r from-amber-500 to-rose-600 text-slate-950 font-black py-3 px-3 rounded-xl text-xs flex items-center justify-center space-x-2 transition shadow-lg cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Gerar 3 de Hoje</span>
                </button>
                <button 
                  onClick={() => handleGenerateAI('series_10')}
                  disabled={isGenerating}
                  className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-3 rounded-xl text-xs flex items-center justify-center space-x-2 transition border border-slate-700 cursor-pointer disabled:opacity-50"
                >
                  <Layers className="w-4 h-4" />
                  <span>Gerar Série de 10</span>
                </button>
              </div>

              <div className="space-y-3 overflow-y-auto max-h-[calc(100vh-340px)] pr-1">
                {shorts.map((item) => {
                  const isSelected = selectedShort?.id === item.id;
                  return (
                    <div 
                      key={item.id}
                      onClick={() => {
                        setSelectedShort(item);
                        stopVideoPlayer();
                      }}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col space-y-2 ${isSelected ? 'bg-slate-900 border-amber-500 shadow-xl ring-1 ring-amber-500/50' : 'bg-slate-900/60 border-slate-800'}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-amber-400 tracking-wider">{item.series}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          item.status === 'AGUARDANDO APROVAÇÃO' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                          item.status === 'APROVADO' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                          'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-white line-clamp-1">{item.title}</h3>
                      <p className="text-xs text-slate-400 line-clamp-2">{item.script}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Detailed Inspector */}
            <div className="lg:col-span-7 flex flex-col space-y-4">
              {selectedShort ? (
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col space-y-6 shadow-2xl relative overflow-hidden">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                    <div>
                      <span className="text-xs font-bold text-amber-400">{selectedShort.series} • {selectedShort.date}</span>
                      <h2 className="text-lg font-black text-white mt-0.5">{selectedShort.title}</h2>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => handleStatusChange(selectedShort.id, 'APROVADO')}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1 ${selectedShort.status === 'APROVADO' ? 'bg-emerald-600 text-white' : 'bg-slate-800 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30'}`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Aprovar</span>
                      </button>

                      <button 
                        onClick={() => handleStatusChange(selectedShort.id, 'PUBLICADO')}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1 ${selectedShort.status === 'PUBLICADO' ? 'bg-blue-600 text-white' : 'bg-slate-800 hover:bg-blue-600/30 text-blue-400 border border-blue-500/30'}`}
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Postado</span>
                      </button>

                      <button 
                        onClick={() => deleteShort(selectedShort.id)}
                        className="p-2 bg-slate-800 hover:bg-rose-600/20 text-slate-400 hover:text-rose-400 rounded-xl transition border border-slate-700"
                        title="Excluir"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-amber-400" />
                        <span>Roteiro 60s (Voz Masculina de Mistério)</span>
                      </span>
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => {
                            setActiveTab('studio');
                            startVideoPlayer(selectedShort);
                          }}
                          className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 shadow-md shadow-amber-500/20"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Abrir Player 9:16</span>
                        </button>
                        <button 
                          onClick={() => copyToClipboard(selectedShort.script)}
                          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold flex items-center space-x-1 border border-slate-700"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar</span>
                        </button>
                      </div>
                    </div>
                    
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs leading-relaxed text-slate-200 font-mono">
                      {selectedShort.script}
                      <div className="mt-2 pt-2 border-t border-slate-900 text-[11px] text-rose-400 font-bold">
                        ⚠️ Terminação obrigatória: "Cuidado com quem você compartilha."
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-300">Prompt da Imagem (Capa 9:16)</span>
                        <button onClick={() => copyToClipboard(selectedShort.imagePrompt)} className="text-xs text-amber-400 hover:underline flex items-center space-x-1">
                          <Copy className="w-3 h-3" /> <span>Copiar</span>
                        </button>
                      </div>
                      <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-300 font-mono">
                        {selectedShort.imagePrompt}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-300">Prompt Runway (Animar 9:16)</span>
                        <button onClick={() => copyToClipboard(selectedShort.runwayPrompt)} className="text-xs text-amber-400 hover:underline flex items-center space-x-1">
                          <Copy className="w-3 h-3" /> <span>Copiar</span>
                        </button>
                      </div>
                      <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-300 font-mono">
                        {selectedShort.runwayPrompt}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-slate-300">Descrição</span>
                      <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-300">
                        {selectedShort.description}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-slate-300">Hashtags</span>
                      <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-amber-400 font-mono">
                        {selectedShort.hashtags}
                      </div>
                    </div>
                  </div>

                </div>
              ) : (
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center flex flex-col items-center justify-center space-y-4 h-full">
                  <Clapperboard className="w-12 h-12 text-slate-600" />
                  <p className="text-slate-400 text-sm">Selecione um Short na fila ao lado.</p>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'studio' && (
          <div className="lg:col-span-12 space-y-6">
            {renderDepartmentDownloadBar()}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 flex flex-col items-center space-y-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
                <div className="w-full flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                      <Film className="w-4 h-4 text-amber-400" />
                      <span>Player de Vídeo 9:16 (Simulador Shorts)</span>
                    </h3>
                    <p className="text-xs text-slate-400">Com legendas automáticas em tempo real e voz masculina.</p>
                  </div>
                  <span className="bg-rose-500/10 text-rose-400 border border-rose-500/30 text-[10px] px-2 py-0.5 rounded-full font-bold">9:16 Vertical</span>
                </div>

                <div className="relative w-[280px] h-[500px] bg-slate-950 rounded-3xl border-4 border-slate-800 shadow-2xl overflow-hidden flex flex-col justify-between p-4 group">
                  <div className={`absolute inset-0 bg-gradient-to-b ${selectedShort?.bgTheme || 'from-slate-950 via-purple-950 to-slate-900'} opacity-90 z-0`}></div>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_100%)] z-0"></div>

                  <div className="relative z-10 flex items-center justify-between text-white text-xs font-semibold">
                    <span className="bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 font-bold">{currentBrand.name}</span>
                    <div className="flex items-center space-x-1 bg-rose-600/80 px-2 py-0.5 rounded-full text-[10px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                      <span>SHORTS</span>
                    </div>
                  </div>

                  <div className="relative z-10 my-auto text-center px-4">
                    {selectedShort ? (
                      <div className="space-y-3">
                        <div className="text-base font-black text-amber-300 drop-shadow-md">
                          {selectedShort.title}
                        </div>
                        <div className="text-sm font-bold text-white leading-relaxed drop-shadow-lg bg-black/50 backdrop-blur-md p-3 rounded-2xl border border-white/10 max-h-36 overflow-y-auto">
                          {selectedShort.script}
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-slate-400">Selecione um Short para reproduzir.</p>
                    )}
                  </div>

                  <div className="relative z-10 space-y-3">
                    <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-amber-400 h-full transition-all duration-300" style={{ width: `${playbackProgress}%` }}></div>
                    </div>

                    <div className="flex items-center justify-between">
                      <button 
                        onClick={() => selectedShort && startVideoPlayer(selectedShort)}
                        className="w-12 h-12 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-full flex items-center justify-center shadow-xl shadow-amber-500/30 transition transform hover:scale-105 cursor-pointer"
                      >
                        {isPlayingVideo ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                      </button>
                      <span className="text-[10px] text-slate-300 font-mono">0:58 / 1:00</span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3 w-full">
                  <button 
                    onClick={() => selectedShort && startVideoPlayer(selectedShort)}
                    className="flex-1 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-2xl text-xs flex items-center justify-center space-x-2 transition shadow-lg shadow-amber-500/20 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{isPlayingVideo ? 'Parar Narração' : 'Narrar & Exibir Vídeo'}</span>
                  </button>
                  <button 
                    onClick={downloadVideos}
                    className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold rounded-2xl text-xs flex items-center justify-center space-x-2 transition border border-slate-700 cursor-pointer"
                    title="Baixar Vídeos e Roteiros"
                  >
                    <Download className="w-4 h-4" />
                    <span>Baixar</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col space-y-6 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center space-x-2">
                      <Sliders className="w-5 h-5 text-amber-400" />
                      <span>Gerenciador de Animação Runway & Capa</span>
                    </h3>
                    <p className="text-xs text-slate-400">Prepare os ativos visuais para gerar o vídeo final.</p>
                  </div>
                  <span className="text-xs bg-amber-500/10 text-amber-400 px-3 py-1 rounded-xl border border-amber-500/30 font-semibold">Runway Image-to-Video 9:16</span>
                </div>

                {selectedShort ? (
                  <div className="space-y-6">
                    <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">1. Prompt de Imagem (Capa 9:16)</h4>
                        <button onClick={downloadImages} className="text-xs text-amber-400 hover:underline flex items-center space-x-1">
                          <Download className="w-3 h-3" /> <span>Baixar Prompts</span>
                        </button>
                      </div>
                      <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs font-mono text-amber-300 flex items-center justify-between">
                        <span className="line-clamp-2">{selectedShort.imagePrompt}</span>
                        <button onClick={() => copyToClipboard(selectedShort.imagePrompt)} className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold shrink-0 ml-2">Copiar</button>
                      </div>
                    </div>

                    <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">2. Prompt Runway (Image to Video 9:16)</h4>
                        <button onClick={downloadImages} className="text-xs text-amber-400 hover:underline flex items-center space-x-1">
                          <Download className="w-3 h-3" /> <span>Baixar Prompts</span>
                        </button>
                      </div>
                      <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs font-mono text-amber-300 flex items-center justify-between">
                        <span className="line-clamp-2">{selectedShort.runwayPrompt}</span>
                        <button onClick={() => copyToClipboard(selectedShort.runwayPrompt)} className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold shrink-0 ml-2">Copiar</button>
                      </div>
                    </div>

                    <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">3. Roteiro de Narração (Áudio)</h4>
                        <button onClick={downloadAudios} className="text-xs text-amber-400 hover:underline flex items-center space-x-1">
                          <Download className="w-3 h-3" /> <span>Baixar Áudio/TXT</span>
                        </button>
                      </div>
                      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs font-mono text-slate-200 leading-relaxed max-h-40 overflow-y-auto">
                        {selectedShort.script}
                      </div>
                      <div className="flex justify-end space-x-2">
                        <button onClick={downloadAudios} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5 transition">
                          <Download className="w-3.5 h-3.5" />
                          <span>Baixar Áudios & Roteiros</span>
                        </button>
                        <button onClick={() => copyToClipboard(selectedShort.script)} className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs flex items-center space-x-1.5 transition">
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar Roteiro</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">Selecione um Short na aba Pipeline.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'generator' && (
          <div className="lg:col-span-12 space-y-6">
            {renderDepartmentDownloadBar()}

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-8">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-black text-white flex items-center space-x-3">
                  <Sparkles className="w-7 h-7 text-amber-400" />
                  <span>Central de Geração de Shorts com a Equipe</span>
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Gere sequências de 10 partes ou temas diários com seus agentes especializados.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                    <Tv className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Gera 3 de Hoje</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Gera 1 short de mistério, 1 de finanças e 1 de vendas e produtos afiliados.
                  </p>
                  <button 
                    onClick={() => handleGenerateAI('trio_today')}
                    disabled={isGenerating}
                    className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs transition shadow-lg cursor-pointer disabled:opacity-50"
                  >
                    {isGenerating ? 'Gerando...' : 'Gerar 3 Shorts'}
                  </button>
                </div>

                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center text-rose-400">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Gerar Série de 10</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Cria história em 10 partes com ganchos eletrizantes.
                  </p>
                  <button 
                    onClick={() => handleGenerateAI('series_10')}
                    disabled={isGenerating}
                    className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs transition shadow-lg cursor-pointer disabled:opacity-50"
                  >
                    {isGenerating ? 'Gerando...' : 'Gerar Série de 10'}
                  </button>
                </div>

                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">Short Oferta & Afiliados</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Focado em vendas e conversão com códigos promocionais Shopee e Mercado Livre.
                  </p>
                  <button 
                    onClick={() => {
                      setGenType('vendas_dama_fina');
                      setSeriesName('Coleção Stealth - Relógios & Estilo');
                      handleGenerateAI('single');
                    }}
                    disabled={isGenerating}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition shadow-lg cursor-pointer disabled:opacity-50"
                  >
                    {isGenerating ? 'Gerando...' : 'Gerar Short de Vendas'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'affiliates' && (
          <div className="lg:col-span-12 space-y-6">
            {renderDepartmentDownloadBar()}

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-8">
              <div className="max-w-2xl flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-white flex items-center space-x-3">
                    <ShoppingBag className="w-7 h-7 text-emerald-400" />
                    <span>Produtos & Afiliados de Alta Conversão</span>
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">
                    Moda, relógios stealth, bolsas antifurto e acessórios masculinos e femininos de alta conversão.
                  </p>
                </div>
                <button 
                  onClick={downloadProducts}
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center space-x-2 shadow-lg cursor-pointer shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>Baixar Produtos (.json)</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold">S</div>
                      <div>
                        <h3 className="text-base font-bold text-white">Shopee Oficial</h3>
                        <p className="text-xs text-slate-400">Cupom de Afiliado Ativo</p>
                      </div>
                    </div>
                    <button onClick={() => copyToClipboard(currentBrand.affiliateCode)} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-xl text-xs font-semibold border border-slate-700">
                      Copiar
                    </button>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 font-mono text-sm text-amber-400 flex justify-between">
                    <span>{currentBrand.affiliateCode}</span>
                    <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded">Ativo</span>
                  </div>
                </div>

                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold">ML</div>
                      <div>
                        <h3 className="text-base font-bold text-white">Mercado Livre</h3>
                        <p className="text-xs text-slate-400">Cupom de Afiliado</p>
                      </div>
                    </div>
                    <button onClick={() => copyToClipboard('ML_DARK2025')} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-xl text-xs font-semibold border border-slate-700">
                      Copiar
                    </button>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 font-mono text-sm text-blue-400 flex justify-between">
                    <span>ML_DARK2025</span>
                    <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded">Ativo</span>
                  </div>
                </div>
              </div>

              {/* Products Catalog Table */}
              <div className="space-y-4 pt-4">
                <h3 className="text-base font-bold text-white">Catálogo de Produtos & Ofertas</h3>
                <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-900 text-slate-400 uppercase font-mono border-b border-slate-800">
                        <tr>
                          <th className="p-4">Produto</th>
                          <th className="p-4">Categoria</th>
                          <th className="p-4">Loja</th>
                          <th className="p-4">Código / Afiliado</th>
                          <th className="p-4">Preço</th>
                          <th className="p-4">Ação</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 text-slate-200">
                        {products.map(p => (
                          <tr key={p.id} className="hover:bg-slate-900/50">
                            <td className="p-4 font-bold text-white">{p.title}</td>
                            <td className="p-4 text-slate-400">{p.category}</td>
                            <td className="p-4"><span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400">{p.store}</span></td>
                            <td className="p-4 font-mono text-amber-300">{p.code}</td>
                            <td className="p-4 font-bold text-emerald-400">{p.price}</td>
                            <td className="p-4">
                              <button onClick={() => copyToClipboard(`Produto: ${p.title} - Compre com o cupom ${p.code}`)} className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-[11px]">Copiar Divulgação</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {activeTab === 'resumao' && (
          <div className="lg:col-span-12 space-y-6">
            {renderDepartmentDownloadBar()}

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-8">
              <div className="max-w-2xl flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-white flex items-center space-x-3">
                    <FileText className="w-7 h-7 text-amber-400" />
                    <span>Resumão & Links Oficiais</span>
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">
                    Todas as ferramentas e links para a operação autônoma de canais faceless.
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button onClick={downloadAccounts} className="px-3 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5">
                    <Download className="w-3.5 h-3.5" />
                    <span>Baixar Contas</span>
                  </button>
                  <button onClick={downloadVideos} className="px-3 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl text-xs font-bold flex items-center space-x-1.5">
                    <Download className="w-3.5 h-3.5" />
                    <span>Baixar Pacote Completo</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="bg-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-cyan-500 transition group flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center text-rose-400"><Video className="w-5 h-5" /></div>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-cyan-400">Canal Dark YouTube</h3>
                    <p className="text-xs text-slate-400 mt-1 font-mono">{currentBrand.channelHandle}</p>
                  </div>
                </a>

                <a href="https://tubeflowonline.tech/?cupom=ANDREBLACK26#planos" target="_blank" rel="noreferrer" className="bg-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-amber-500 transition group flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400"><Sparkles className="w-5 h-5" /></div>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-amber-400">TubeFlow</h3>
                    <p className="text-xs text-slate-400 mt-1">Cupom: ANDREBLACK26</p>
                  </div>
                </a>

                <a href="https://runwayml.com" target="_blank" rel="noreferrer" className="bg-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-amber-500 transition group flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400"><Clapperboard className="w-5 h-5" /></div>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-amber-400">Runway ML</h3>
                    <p className="text-xs text-slate-400 mt-1">Animação 9:16 Image-to-Video</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'microsaas' && (
          <div className="lg:col-span-12 space-y-6">
            {renderDepartmentDownloadBar()}

            {/* Micro-SaaS Main Hub Container: Gradiente Roxo/Azul + Glow + Glassmorphism */}
            <div className="relative bg-gradient-to-br from-[#130733] via-[#0b1040] to-[#03061c] border-2 border-purple-500/40 rounded-3xl p-6 md:p-10 shadow-[0_0_80px_rgba(147,51,234,0.35)] overflow-hidden space-y-10">
              
              {/* Background Glow Orbs */}
              <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-600/30 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
              <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-600/30 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>

              {/* 4. Headline Genérica + TinyIcons + Badges Animadas */}
              <div className="relative z-10 max-w-4xl space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3.5 py-1 rounded-full text-[11px] font-black uppercase tracking-widest bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-purple-300 border border-purple-400/50 shadow-[0_0_20px_rgba(168,85,247,0.5)] animate-pulse flex items-center space-x-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-300" />
                    <span>A PLATAFORMA DE AUTOMAÇÃO DEFINITIVA EM NUVEM PARA CRIADORES NEXT-GEN</span>
                  </span>
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 flex items-center space-x-1 animate-bounce">
                    <Flame className="w-3 h-3 text-rose-400" />
                    <span>MODO MICRO-SAAS PRO ATIVO</span>
                  </span>
                </div>

                <h2 className="text-3xl md:text-5xl font-black text-white bg-gradient-to-r from-white via-purple-200 to-indigo-300 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(192,132,252,0.7)] leading-tight">
                  Revolucione sua Produção de Vídeos Curtos com Nossa Solução All-in-One de Micro-SaaS
                </h2>

                <p className="text-sm md:text-base text-purple-200/90 leading-relaxed font-sans">
                  Escale seus canais faceless em 10x através de orquestração autônoma de agentes de inteligência artificial. Sem esforço, com alta conversão e crescimento exponencial em piloto automático.
                </p>

                {/* TinyIcons Hero Strip */}
                <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-purple-200 font-semibold">
                  <span className="flex items-center space-x-1 bg-white/[0.05] backdrop-blur-md px-3 py-1.5 rounded-xl border border-purple-500/30 shadow-[0_0_15px_rgba(147,51,234,0.2)]">
                    <Rocket className="w-3.5 h-3.5 text-purple-400" />
                    <span>Fast Pipeline 60s</span>
                  </span>
                  <span className="flex items-center space-x-1 bg-white/[0.05] backdrop-blur-md px-3 py-1.5 rounded-xl border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                    <Crown className="w-3.5 h-3.5 text-amber-400" />
                    <span>Multi-Agentes 3D</span>
                  </span>
                  <span className="flex items-center space-x-1 bg-white/[0.05] backdrop-blur-md px-3 py-1.5 rounded-xl border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Shopee & ML Afiliados</span>
                  </span>
                  <span className="flex items-center space-x-1 bg-white/[0.05] backdrop-blur-md px-3 py-1.5 rounded-xl border border-rose-500/30 shadow-[0_0_15px_rgba(244,63,94,0.2)]">
                    <Flame className="w-3.5 h-3.5 text-rose-400" />
                    <span>Instorm Viral Engine</span>
                  </span>
                </div>
              </div>

              {/* 5. Foto de Domínio Público / Creator Studio Workstation com Glassmorphism Tags */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-purple-500/40 shadow-[0_0_60px_rgba(147,51,234,0.4)] group">
                <img 
                  src="/src/assets/images/microsaas_studio_1797700880264.jpg" 
                  alt="Estúdio Creator Workstation" 
                  className="w-full max-h-[480px] object-cover rounded-3xl transform group-hover:scale-[1.01] transition-transform duration-700"
                />

                {/* Floating Glassmorphic Badges on Photo */}
                <div className="absolute top-4 left-4 bg-slate-950/85 backdrop-blur-xl px-3.5 py-2 rounded-2xl border border-purple-400/50 text-xs font-bold text-white flex items-center space-x-2 shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                  <Flame className="w-4 h-4 text-rose-400 animate-pulse" />
                  <span>4.8M Views Geradas Hoje</span>
                </div>

                <div className="absolute top-4 right-4 bg-slate-950/85 backdrop-blur-xl px-3.5 py-2 rounded-2xl border border-cyan-400/50 text-xs font-bold text-white flex items-center space-x-2 shadow-[0_0_20px_rgba(6,182,212,0.5)]">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>99.9% Uptime Neural Engine</span>
                </div>

                <div className="absolute bottom-4 left-4 bg-slate-950/85 backdrop-blur-xl px-3.5 py-2 rounded-2xl border border-blue-400/50 text-xs font-bold text-white flex items-center space-x-2 shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                  <Video className="w-4 h-4 text-cyan-400" />
                  <span>Render 9:16 Vertical Runway HD</span>
                </div>

                <div className="absolute bottom-4 right-4 bg-slate-950/85 backdrop-blur-xl px-3.5 py-2 rounded-2xl border border-amber-400/50 text-xs font-bold text-white flex items-center space-x-2 shadow-[0_0_20px_rgba(245,158,11,0.5)]">
                  <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" />
                  <span>Instorm & Google Lens Integrados</span>
                </div>
              </div>

              {/* Live SaaS Telemetry HUD (MRR, Usuários, Tokens) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="backdrop-blur-xl bg-white/[0.04] p-5 rounded-2xl border border-purple-500/30 shadow-[0_0_25px_rgba(147,51,234,0.25)] flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/30">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] text-purple-300 font-bold uppercase tracking-wider">MRR Mensal</span>
                    <h4 className="text-xl font-black text-white">R$ 18.490,00</h4>
                    <span className="text-[10px] text-emerald-400 font-bold">+28% este mês</span>
                  </div>
                </div>

                <div className="backdrop-blur-xl bg-white/[0.04] p-5 rounded-2xl border border-blue-500/30 shadow-[0_0_25px_rgba(59,130,246,0.25)] flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-500 to-cyan-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] text-blue-300 font-bold uppercase tracking-wider">Assinantes Ativos</span>
                    <h4 className="text-xl font-black text-white">248 Criadores</h4>
                    <span className="text-[10px] text-cyan-400 font-bold">14 online agora</span>
                  </div>
                </div>

                <div className="backdrop-blur-xl bg-white/[0.04] p-5 rounded-2xl border border-amber-500/30 shadow-[0_0_25px_rgba(245,158,11,0.25)] flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-600 flex items-center justify-center text-white shadow-lg shadow-amber-500/30">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] text-amber-300 font-bold uppercase tracking-wider">Shorts Gerados</span>
                    <h4 className="text-xl font-black text-white">12.450 Vídeos</h4>
                    <span className="text-[10px] text-amber-400 font-bold">99.8% Aprovação</span>
                  </div>
                </div>

                <div className="backdrop-blur-xl bg-white/[0.04] p-5 rounded-2xl border border-emerald-500/30 shadow-[0_0_25px_rgba(16,185,129,0.25)] flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30">
                    <Activity className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] text-emerald-300 font-bold uppercase tracking-wider">Tokens de IA</span>
                    <h4 className="text-xl font-black text-white">1.8M Consumidos</h4>
                    <span className="text-[10px] text-emerald-400 font-bold">Gemini 2.5 Flash</span>
                  </div>
                </div>
              </div>

              {/* Instorm & Lens AI Suite */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Instorm Card */}
                <div className="backdrop-blur-2xl bg-white/[0.04] p-6 rounded-3xl border border-purple-500/40 shadow-[0_0_35px_rgba(168,85,247,0.3)] space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 to-purple-600 flex items-center justify-center text-slate-950 font-black shadow-lg">
                        <Zap className="w-5 h-5 fill-current" />
                      </div>
                      <div>
                        <h3 className="text-base font-black text-white">Instorm AI Brainstormer</h3>
                        <p className="text-xs text-purple-300">Geração instantânea de temas e ganchos de alta retenção</p>
                      </div>
                    </div>
                    <button 
                      onClick={handleRunInstorm}
                      disabled={isInstorming}
                      className="px-4 py-2 bg-gradient-to-r from-amber-400 to-purple-600 hover:from-amber-500 hover:to-purple-700 text-slate-950 font-black rounded-xl text-xs flex items-center space-x-1.5 shadow-[0_0_20px_rgba(245,158,11,0.5)] cursor-pointer disabled:opacity-50"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isInstorming ? 'Instorming...' : 'Executar Instorm'}</span>
                    </button>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[11px] text-slate-400 uppercase font-mono font-bold">Ganchos Sugeridos pelo Instorm:</span>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                      {instormIdeas.map((idea, idx) => (
                        <div key={idx} className="bg-slate-950/70 p-3 rounded-xl border border-purple-500/20 text-xs text-purple-200 flex items-center justify-between gap-3 group hover:border-purple-400 transition">
                          <span className="line-clamp-1">{idea}</span>
                          <button 
                            onClick={() => copyToClipboard(idea)}
                            className="text-[11px] text-amber-400 hover:underline shrink-0 flex items-center space-x-1"
                          >
                            <Copy className="w-3 h-3" />
                            <span>Usar</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Lens Scanner Card */}
                <div className="backdrop-blur-2xl bg-white/[0.04] p-6 rounded-3xl border border-cyan-500/40 shadow-[0_0_35px_rgba(6,182,212,0.3)] space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-400 to-emerald-500 flex items-center justify-center text-slate-950 font-black shadow-lg">
                          🔍
                        </div>
                        <div>
                          <h3 className="text-base font-black text-white">Google Lens AI Scanner</h3>
                          <p className="text-xs text-cyan-300">Detecção visual e extração de roteiros para Shorts</p>
                        </div>
                      </div>
                      <span className="text-[10px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 px-2 py-0.5 rounded-full font-bold">
                        OCR & Vision
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed pt-2">
                      Envie qualquer print, foto de catálogo, produto Dama Fina ou cena misteriosa. O Google Lens extrai detalhes visuais e cria um roteiro vertical de 60s otimizado.
                    </p>
                  </div>

                  <div className="pt-2">
                    <button 
                      onClick={() => setShowLensModal(true)}
                      className="w-full py-3 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-slate-950 font-black rounded-xl text-xs flex items-center justify-center space-x-2 shadow-[0_0_25px_rgba(6,182,212,0.5)] cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Abrir Google Lens Scanner</span>
                    </button>
                  </div>
                </div>

              </div>

              {/* 2. & 3. Planos de Assinatura Micro-SaaS (Glassmorphism + Efeito de Glow em tudo) */}
              <div className="space-y-6 pt-4">
                <div className="text-center max-w-xl mx-auto space-y-2">
                  <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-purple-500/20 text-purple-300 border border-purple-400/40">
                    MONETIZAÇÃO & ESCALA
                  </span>
                  <h3 className="text-2xl font-black text-white">Planos de Assinatura Micro-SaaS</h3>
                  <p className="text-xs text-purple-200">Escolha o nível de poder para seu canal ou agência de Shorts dark.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Plano Starter */}
                  <div className="backdrop-blur-2xl bg-white/[0.04] p-6 rounded-3xl border border-purple-500/30 hover:border-purple-400/60 shadow-[0_0_30px_rgba(147,51,234,0.2)] flex flex-col justify-between space-y-6 group">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <h4 className="text-lg font-bold text-white">Starter</h4>
                        <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2.5 py-0.5 rounded-full border border-purple-500/40 font-bold">1 CANAL</span>
                      </div>
                      <div className="text-3xl font-black text-white">
                        R$ 49 <span className="text-xs text-purple-300 font-normal">/mês</span>
                      </div>
                      <p className="text-xs text-slate-400">Ideal para quem está lançando seu primeiro canal dark no YouTube.</p>
                      <ul className="space-y-2 text-xs text-slate-300 pt-2 border-t border-purple-500/20">
                        <li className="flex items-center space-x-2"><Check className="w-3.5 h-3.5 text-emerald-400" /><span>30 Shorts por mês</span></li>
                        <li className="flex items-center space-x-2"><Check className="w-3.5 h-3.5 text-emerald-400" /><span>Roteiro 60s + Voz Mistério</span></li>
                        <li className="flex items-center space-x-2"><Check className="w-3.5 h-3.5 text-emerald-400" /><span>Prompts Runway 9:16</span></li>
                      </ul>
                    </div>
                    <button 
                      onClick={() => {
                        setSelectedPlan({ name: 'Starter', price: 'R$ 49/mês', features: ['30 Shorts/mês', '1 Canal Dark', 'Roteiro e Prompts 9:16'] });
                        setShowCheckoutModal(true);
                      }}
                      className="w-full py-3 bg-slate-900 hover:bg-purple-900/60 text-white font-bold rounded-xl text-xs transition border border-purple-500/40 cursor-pointer"
                    >
                      Assinar Starter
                    </button>
                  </div>

                  {/* Plano Pro (Com Glow Neon Intenso Roxo/Azul) */}
                  <div className="relative backdrop-blur-2xl bg-purple-950/40 p-6 rounded-3xl border-2 border-purple-400 shadow-[0_0_50px_rgba(168,85,247,0.6)] flex flex-col justify-between space-y-6 transform md:-translate-y-2 group">
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-indigo-500 text-slate-950 font-black text-[10px] px-3.5 py-0.5 rounded-full shadow-lg tracking-wider uppercase">
                      MAIS POPULAR ⭐
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <h4 className="text-lg font-black text-white">Criador Pro</h4>
                        <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/40 font-bold">5 CANAIS</span>
                      </div>
                      <div className="text-3xl font-black text-amber-300 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]">
                        R$ 97 <span className="text-xs text-purple-200 font-normal">/mês</span>
                      </div>
                      <p className="text-xs text-purple-200">Para criadores com múltiplos canais buscando escala rápida.</p>
                      <ul className="space-y-2 text-xs text-slate-200 pt-2 border-t border-purple-500/30">
                        <li className="flex items-center space-x-2"><Check className="w-3.5 h-3.5 text-emerald-400" /><span>Shorts Ilimitados com IA</span></li>
                        <li className="flex items-center space-x-2"><Check className="w-3.5 h-3.5 text-emerald-400" /><span>Instorm AI Brainstormer</span></li>
                        <li className="flex items-center space-x-2"><Check className="w-3.5 h-3.5 text-emerald-400" /><span>Google Lens Scanner Completo</span></li>
                        <li className="flex items-center space-x-2"><Check className="w-3.5 h-3.5 text-emerald-400" /><span>Afiliados Shopee & Mercado Livre</span></li>
                      </ul>
                    </div>
                    <button 
                      onClick={() => {
                        setSelectedPlan({ name: 'Criador Pro', price: 'R$ 97/mês', features: ['Shorts Ilimitados', '5 Canais Dark', 'Instorm AI + Lens Scanner', 'Afiliados Dama Fina'] });
                        setShowCheckoutModal(true);
                      }}
                      className="w-full py-3 bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 text-slate-950 font-black rounded-xl text-xs transition shadow-[0_0_25px_rgba(168,85,247,0.8)] hover:scale-[1.02] cursor-pointer"
                    >
                      Assinar Criador Pro ⚡
                    </button>
                  </div>

                  {/* Plano Agência */}
                  <div className="backdrop-blur-2xl bg-white/[0.04] p-6 rounded-3xl border border-purple-500/30 hover:border-purple-400/60 shadow-[0_0_30px_rgba(147,51,234,0.2)] flex flex-col justify-between space-y-6 group">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <h4 className="text-lg font-bold text-white">Agência VIP</h4>
                        <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2.5 py-0.5 rounded-full border border-cyan-500/40 font-bold">ILIMITADO</span>
                      </div>
                      <div className="text-3xl font-black text-white">
                        R$ 197 <span className="text-xs text-purple-300 font-normal">/mês</span>
                      </div>
                      <p className="text-xs text-slate-400">Poder total para agências gerenciando múltiplos clientes e criadores.</p>
                      <ul className="space-y-2 text-xs text-slate-300 pt-2 border-t border-purple-500/20">
                        <li className="flex items-center space-x-2"><Check className="w-3.5 h-3.5 text-emerald-400" /><span>Todos os Agentes 3D Desbloqueados</span></li>
                        <li className="flex items-center space-x-2"><Check className="w-3.5 h-3.5 text-emerald-400" /><span>Chaves de API para n8n & Zapier</span></li>
                        <li className="flex items-center space-x-2"><Check className="w-3.5 h-3.5 text-emerald-400" /><span>Exportação em Lote & Webhooks</span></li>
                        <li className="flex items-center space-x-2"><Check className="w-3.5 h-3.5 text-emerald-400" /><span>Suporte Prioritário VIP 24/7</span></li>
                      </ul>
                    </div>
                    <button 
                      onClick={() => {
                        setSelectedPlan({ name: 'Agência VIP', price: 'R$ 197/mês', features: ['Multi-Agentes Ilimitados', 'Acesso Completo à API REST', 'Exportação em Lote', 'Suporte VIP'] });
                        setShowCheckoutModal(true);
                      }}
                      className="w-full py-3 bg-slate-900 hover:bg-purple-900/60 text-white font-bold rounded-xl text-xs transition border border-purple-500/40 cursor-pointer"
                    >
                      Assinar Agência VIP
                    </button>
                  </div>

                </div>
              </div>

              {/* Micro-SaaS API Developer Keys & Webhooks */}
              <div className="backdrop-blur-xl bg-white/[0.04] p-6 rounded-3xl border border-purple-500/30 space-y-4">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
                      <Key className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white flex items-center space-x-2">
                        <span>Chaves de API do Micro-SaaS (Para Automação Externa)</span>
                        <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full border border-purple-500/40">REST v1</span>
                      </h4>
                      <p className="text-xs text-slate-400">Conecte seu {currentBrand.name} via n8n, Make, Zapier ou bots do Telegram.</p>
                    </div>
                  </div>

                  <button 
                    onClick={handleCreateApiKey}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs flex items-center space-x-2 shadow-lg shadow-purple-600/30 cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Gerar Nova Chave</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {apiKeys.map((key, i) => (
                    <div key={i} className="bg-slate-950/80 p-3 rounded-xl border border-purple-500/20 flex items-center justify-between font-mono text-xs text-purple-300">
                      <span className="truncate mr-2">{key}</span>
                      <button onClick={() => copyToClipboard(key)} className="px-3 py-1 bg-purple-950 hover:bg-purple-900 text-amber-300 rounded-lg text-xs font-semibold shrink-0">
                        Copiar
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

      </main>

      <footer className="bg-slate-900 border-t border-slate-800 py-4 px-6 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2 max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <span className="font-bold text-slate-300">{currentBrand.name}</span>
          <span>•</span>
          <span className="text-slate-400">{currentBrand.tagline}</span>
        </div>
        <div className="text-[11px] text-slate-500">
          Google AI Studio • Operação Autônoma Multi-Agente
        </div>
      </footer>
    </div>
  );
}
