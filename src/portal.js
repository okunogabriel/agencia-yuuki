import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebase.js';
import {
  PREVIEW_STUDIO_ORDERS,
  renderAdminStudioHub,
  createAdminStudioController,
  formatBrl,
} from './admin-studio.js';
import { IS_GH_PAGES, SITE_HOME, STUDIO_URL, LOGO_URL, apiUrl } from './runtime-config.js';

const ADMIN_EMAIL = 'gabriel.yuuki.okuno@gmail.com';
const CLIENT_LOGIN_DOMAIN = 'clientes.yuukimarketing.com';
const WHATSAPP_BASE = 'https://wa.me/5511989594217';

/**
 * Converts a school/client login name (e.g. "Colégio Canadá") into a deterministic
 * Firebase Auth email ("colegio-canada@clientes.yuukimarketing.com"), or returns
 * the lowercased email directly if the input already contains "@".
 */
function loginNameToEmail(rawInput) {
  const trimmed = String(rawInput || '').trim();
  if (!trimmed) return '';
  if (trimmed.includes('@')) {
    return trimmed.toLowerCase();
  }
  const slug = trimmed
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug ? `${slug}@${CLIENT_LOGIN_DOMAIN}` : '';
}

function displayLoginLabel(clientEmail, fallbackName = '') {
  const email = String(clientEmail || '').trim().toLowerCase();
  if (email.endsWith(`@${CLIENT_LOGIN_DOMAIN}`)) {
    return fallbackName || email.split('@')[0];
  }
  return email;
}

// Normalize 127.0.0.1 -> localhost on load so Firebase Auth domain matches
(function ensureLocalhostHost() {
  const url = new URL(window.location.href);
  if (url.hostname === '127.0.0.1') {
    url.hostname = 'localhost';
    window.location.replace(url.toString());
  }
})();

const currentMonthStr = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
};

const todayIso = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};

const addDaysIso = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

// Read-only showcase data used ONLY in Open Preview mode (and as 1-click portfolio import for Admin)
const PREVIEW_CLIENTS = [
  {
    id: 'preview-colegio-canada',
    name: 'Colégio Canadá',
    segment: 'Escola Particular',
    clientEmail: 'colegio-canada@clientes.yuukimarketing.com',
    status: 'ativo',
    plan: 'Gestão Completa + Reels',
    monthlyReelsGoal: 8,
    contactName: 'Coordenação Colégio Canadá',
    whatsapp: '(11) 99999-0001',
    instagram: '@colegiocanada',
    logoUrl: '/logo-colegio-canada.png',
    notes: 'Login: Colégio Canadá | Campanha de matrículas e produção recorrente de Reels institucionais.',
    driveUrl: 'https://drive.google.com',
    canvaUrl: 'https://www.canva.com',
    adsReportUrl: 'https://lookerstudio.google.com',
    brandGuidelines: 'Tom acolhedor, foco em resultados acadêmicos, segurança e rotina dos laboratórios.',
  },
  {
    id: 'preview-poliedro-guarulhos',
    name: 'Curso Poliedro Guarulhos',
    segment: 'Pré-Vestibular',
    clientEmail: 'curso-poliedro-guarulhos@clientes.yuukimarketing.com',
    status: 'ativo',
    plan: 'Captação + Produção de Reels',
    monthlyReelsGoal: 10,
    contactName: 'Equipe Poliedro Guarulhos',
    whatsapp: '(11) 99999-0002',
    instagram: '@poliedroguarulhos',
    logoUrl: '/logo-poliedro-guarulhos.png',
    notes: 'Login: Curso Poliedro Guarulhos | Foco em aprovações, vestibulares e aulas abertas.',
    driveUrl: 'https://drive.google.com',
    canvaUrl: '',
    adsReportUrl: 'https://lookerstudio.google.com',
    brandGuidelines: 'Tom de alta performance, foco em aprovações USP/Unicamp/ITA e simulados.',
  },
  {
    id: 'preview-prof-almir',
    name: 'Almir Vieira',
    segment: 'Professor Independente',
    clientEmail: 'almir-vieira@clientes.yuukimarketing.com',
    status: 'ativo',
    plan: 'Posicionamento & Reels de Química',
    monthlyReelsGoal: 12,
    contactName: 'Prof. Almir Vieira',
    whatsapp: '(11) 99999-0004',
    instagram: '@profalmirvieira',
    logoUrl: '/foto-almir-vieira.png',
    notes: 'Login: Almir Vieira | Série de Reels de Química para ENEM e Fuvest.',
    driveUrl: '',
    canvaUrl: '',
    adsReportUrl: '',
    brandGuidelines: 'Didática direta, experimentos rápidos e dicas certeiras de vestibular.',
  },
];

const PREVIEW_BRIEFINGS = [
  {
    id: 'prev-brief-1',
    clientId: 'preview-colegio-canada',
    clientName: 'Colégio Canadá',
    clientEmail: 'contato@colegiocanada.com.br',
    createdByUid: 'preview',
    title: 'Campanha Matrículas 2027 — Ensino Médio',
    objective: 'matriculas',
    format: 'reels',
    targetAudience: 'Pais de alunos do 9º ano e 1º ano em Guarulhos',
    coreMessage: 'Mostrar os diferenciais dos laboratórios de ciências, orientação vocacional e aprovações nos principais vestibulares.',
    cta: 'Agendar visita presencial pelo WhatsApp',
    referenceUrl: 'https://instagram.com/agencia.yuuki',
    desiredDate: addDaysIso(5),
    urgency: 'campanha_critica',
    status: 'em_analise',
    agencyVerdict: 'viavel',
    agencyAnalysis: 'Excelente pauta! Sugiro abrirmos os primeiros 3 segundos dentro do laboratório com um aluno apresentando o experimento, e fecharmos com convite direto da coordenação para visita.',
    linkedDeliverableId: '',
  },
  {
    id: 'prev-brief-2',
    clientId: 'preview-poliedro-guarulhos',
    clientName: 'Curso Poliedro Guarulhos',
    clientEmail: 'marketing@poliedroguarulhos.com.br',
    createdByUid: 'preview',
    title: 'Aulão Aberto de Revisão Fuvest & ENEM',
    objective: 'evento',
    format: 'ads',
    targetAudience: 'Vestibulandos de Guarulhos e região (16 a 21 anos)',
    coreMessage: 'Divulgar inscrições gratuitas para o aulão presencial com professores especialistas e material incluso.',
    cta: 'Garantir vaga gratuita no link da bio',
    referenceUrl: '',
    desiredDate: addDaysIso(8),
    urgency: 'alta',
    status: 'recebido',
    agencyVerdict: 'pendente',
    agencyAnalysis: '',
    linkedDeliverableId: '',
  },
];

const PREVIEW_IDEAS = [
  {
    id: 'prev-idea-1',
    clientId: 'preview-colegio-canada',
    clientName: 'Colégio Canadá',
    clientEmail: 'contato@colegiocanada.com.br',
    title: 'Reel: "3 perguntas que todo pai faz na visita à escola"',
    hook: 'Começar no portão com a coordenadora respondendo de forma objetiva sobre acolhimento, segurança e ensino médio.',
    category: 'reels',
    status: 'aprovada_calendario',
    priority: 'alta',
    authorRole: 'agencia',
    authorUid: 'preview-admin',
    authorName: 'Gabriel Yuuki',
    authorEmail: ADMIN_EMAIL,
    upvoterIds: ['u1', 'u2'],
    upvoteCount: 2,
    targetMonth: currentMonthStr(),
    referenceUrl: '',
    agencyNotes: 'Gravação rápida de 15 min com microfone lapela — ótimo para rodar em tráfego local.',
  },
  {
    id: 'prev-idea-2',
    clientId: 'preview-colegio-canada',
    clientName: 'Colégio Canadá',
    clientEmail: 'contato@colegiocanada.com.br',
    title: 'Bastidores da Feira de Ciências com depoimento dos pais',
    hook: 'Captar reações espontâneas das famílias visitando os estandes dos alunos do Ensino Fundamental II.',
    category: 'bastidores',
    status: 'ideia',
    priority: 'media',
    authorRole: 'cliente',
    authorUid: 'preview-client',
    authorName: 'Coordenação Colégio Canadá',
    authorEmail: 'contato@colegiocanada.com.br',
    upvoterIds: ['u1'],
    upvoteCount: 1,
    targetMonth: currentMonthStr(),
    referenceUrl: '',
    agencyNotes: '',
  },
  {
    id: 'prev-idea-3',
    clientId: 'preview-poliedro-guarulhos',
    clientName: 'Curso Poliedro Guarulhos',
    clientEmail: 'marketing@poliedroguarulhos.com.br',
    title: 'Série "1 minuto de aprovação" com ex-alunos na USP',
    hook: 'Entrevistas curtas contando a rotina de simulados e qual conselho dariam para quem está estudando agora.',
    category: 'depoimento',
    status: 'em_producao',
    priority: 'alta',
    authorRole: 'agencia',
    authorUid: 'preview-admin',
    authorName: 'Gabriel Yuuki',
    authorEmail: ADMIN_EMAIL,
    upvoterIds: ['u1', 'u2', 'u3'],
    upvoteCount: 3,
    targetMonth: currentMonthStr(),
    referenceUrl: '',
    agencyNotes: 'Formato com maior retenção e compartilhamento entre estudantes.',
  },
];

const PREVIEW_DELIVERABLES = [
  {
    id: 'prev-del-1',
    clientId: 'preview-colegio-canada',
    clientName: 'Colégio Canadá',
    clientEmail: 'contato@colegiocanada.com.br',
    title: 'Reel — Tour pelos laboratórios e rotina escolar',
    category: 'reels',
    status: 'aguardando_cliente',
    dueDate: addDaysIso(3),
    previewUrl: 'https://instagram.com/agencia.yuuki',
    description: 'Edição finalizada com legenda dinâmica e chamada para agendamento de visita.',
    clientFeedback: '',
  },
  {
    id: 'prev-del-2',
    clientId: 'preview-poliedro-guarulhos',
    clientName: 'Curso Poliedro Guarulhos',
    clientEmail: 'marketing@poliedroguarulhos.com.br',
    title: 'Relatório Mensal de Captação e Reels',
    category: 'relatorio',
    status: 'aprovado',
    dueDate: addDaysIso(1),
    previewUrl: 'https://instagram.com/agencia.yuuki',
    description: 'Consolidado de alcance orgânico, leads qualificados e custo por matrícula.',
    clientFeedback: 'Aprovado pela direção!',
  },
];

const PREVIEW_CALENDAR_TASKS = [
  {
    id: 'prev-task-1',
    clientId: 'preview-colegio-canada',
    clientName: 'Colégio Canadá',
    clientEmail: 'colegio-canada@clientes.yuukimarketing.com',
    title: 'Gravar vídeo tour nos laboratórios',
    date: addDaysIso(2),
    done: false,
  },
  {
    id: 'prev-task-2',
    clientId: 'preview-poliedro-guarulhos',
    clientName: 'Curso Poliedro Guarulhos',
    clientEmail: 'curso-poliedro-guarulhos@clientes.yuukimarketing.com',
    title: 'Publicar Reel de depoimento de ex-aluno',
    date: addDaysIso(4),
    done: false,
  },
];

function getNormalizedPath() {
  const raw = (window.location.pathname || '/').replace(/\/+$/, '').toLowerCase();
  return raw || '/';
}

function isPreviewQueryRequested() {
  return new URLSearchParams(window.location.search).get('preview') === '1';
}

function getInitialRouteView() {
  const p = getNormalizedPath();
  const preview = isPreviewQueryRequested();
  if (p === '/admin' && preview) return 'open-admin';
  if ((p === '/portal' || p === '/clientes') && preview) return 'open-client';
  return 'login';
}

const state = {
  authReady: false,
  user: null,
  isAdmin: false,
  view: getInitialRouteView(), // 'login' | 'open-client' | 'open-admin'
  openClientId: PREVIEW_CLIENTS[0].id,
  loginInput: '',
  showPassword: false,
  signingIn: false,
  authSwitching: false,
  unverifiedAuthError: false,
  authError: null,
  adminTab: 'briefings',
  adminSelectedClientId: null,
  adminClientTab: 'calendar',
  adminShowRequests: false,
  adminShowStudioHub: false,
  studioFilterStatus: 'all',
  clientTab: 'calendar',
  previewClientId: null,
  searchQuery: '',
  filterClient: 'all',
  deliverableFilterStatus: 'all',
  briefingFilterStatus: 'all',
  ideaFilterStatus: 'all',
  ideaFilterAuthor: 'all',
  ideaSort: 'votes',
  ideaShowDeleted: false,
  calendarMonth: currentMonthStr(),
  selectedCalendarDate: todayIso(),
  calendarShowHolidays: true,
  editingCalTaskId: null,
  clients: [],
  deliverables: [],
  briefings: [],
  ideas: [],
  calendarTasks: [],
  accessRequests: [],
  studioOrders: [],
  billingSettings: null,
  loadingData: false,
  editingProfile: false,
  revisionTargetId: null,
};

let unsubClients = null;
let unsubDeliverables = null;
let unsubBriefings = null;
let unsubIdeas = null;
let unsubCalendarTasks = null;
let unsubRequests = null;
let unsubStudioOrders = null;

function clearListeners() {
  [unsubClients, unsubDeliverables, unsubBriefings, unsubIdeas, unsubCalendarTasks, unsubRequests, unsubStudioOrders].forEach((fn) => {
    if (fn) fn();
  });
  unsubClients = null;
  unsubDeliverables = null;
  unsubBriefings = null;
  unsubIdeas = null;
  unsubCalendarTasks = null;
  unsubRequests = null;
  unsubStudioOrders = null;
}

function setRouteView(nextView, urlPath = null) {
  state.view = nextView;
  state.authError = null;
  if (urlPath) {
    const currentFull = `${window.location.pathname}${window.location.search}`;
    if (currentFull !== urlPath) {
      window.history.pushState({}, '', urlPath);
    }
  }
  render();
}

window.addEventListener('popstate', () => {
  state.view = getInitialRouteView();
  state.authError = null;
  render();
});

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeExternalUrl(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

function safeLogoPath(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  return safeExternalUrl(trimmed);
}

function toMillis(ts) {
  if (!ts) return 0;
  if (typeof ts.toMillis === 'function') return ts.toMillis();
  if (typeof ts.seconds === 'number') return ts.seconds * 1000;
  const d = Date.parse(String(ts));
  return Number.isNaN(d) ? 0 : d;
}

function formatDateBr(raw) {
  if (!raw) return 'Sem prazo';
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    const [y, m, d] = raw.split('-');
    return `${d}/${m}/${y}`;
  }
  const ms = toMillis(raw);
  if (!ms) return escapeHtml(raw);
  return new Date(ms).toLocaleDateString('pt-BR');
}

function formatMonthLabel(ym) {
  if (!/^\d{4}-\d{2}$/.test(ym || '')) return ym || '';
  const [y, m] = ym.split('-').map(Number);
  const months = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
  ];
  return `${months[(m - 1) % 12]} ${y}`;
}

function shiftMonth(ym, delta) {
  const [y, m] = ym.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function formatLongDateBr(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || '')) return formatDateBr(iso);
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
}

function isoFromDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function computeEasterDate(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function addDaysToDate(base, days) {
  const dt = new Date(base.getFullYear(), base.getMonth(), base.getDate() + days);
  return isoFromDate(dt);
}

function getNthWeekdayIso(year, month, weekday, nth) {
  const first = new Date(year, month - 1, 1);
  const offset = (weekday - first.getDay() + 7) % 7;
  const day = 1 + offset + (nth - 1) * 7;
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function getLastWeekdayIso(year, month, weekday) {
  const last = new Date(year, month, 0);
  const offset = (last.getDay() - weekday + 7) % 7;
  const day = last.getDate() - offset;
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function getImportantDatesForMonth(year, month) {
  const ym = `${year}-${String(month).padStart(2, '0')}`;
  const pad = (mm, dd) => `${year}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;
  const easter = computeEasterDate(year);

  const all = [
    // Janeiro
    { date: pad(1, 1), title: 'Confraternização Universal', shortTitle: 'Ano Novo', kind: 'feriado', tip: 'Mensagem de boas-vindas ao novo ano letivo para famílias e alunos.' },
    { date: pad(1, 24), title: 'Dia Internacional da Educação', shortTitle: 'Dia da Educação', kind: 'educacao', tip: 'Reel posicionando os diferenciais pedagógicos da instituição.' },
    { date: pad(1, 25), title: 'Aniversário de São Paulo', shortTitle: 'Aniv. SP', kind: 'comemorativa', tip: 'Conteúdo regional e preparação para a volta às aulas.' },
    // Março
    { date: pad(3, 8), title: 'Dia Internacional da Mulher', shortTitle: 'Dia da Mulher', kind: 'comemorativa', tip: 'Homenagem às educadoras, coordenadoras, alunas e mães.' },
    { date: pad(3, 15), title: 'Dia da Escola', shortTitle: 'Dia da Escola', kind: 'educacao', tip: 'Tour dinâmico pelos espaços da escola e bastidores do dia a dia.' },
    { date: pad(3, 22), title: 'Dia Mundial da Água', shortTitle: 'Dia da Água', kind: 'comemorativa', tip: 'Mostrar projetos de sustentabilidade e ciências dos alunos.' },
    // Abril
    { date: pad(4, 2), title: 'Conscientização do Autismo', shortTitle: 'Autismo', kind: 'educacao', tip: 'Conteúdo de inclusão e acolhimento escolar.' },
    { date: pad(4, 18), title: 'Dia Nacional do Livro Infantil', shortTitle: 'Livro Infantil', kind: 'educacao', tip: 'Gravar alunos na biblioteca falando do livro favorito.' },
    { date: pad(4, 19), title: 'Dia dos Povos Indígenas', shortTitle: 'Povos Indígenas', kind: 'educacao', tip: 'Cobertura de atividades culturais realizadas em sala.' },
    { date: pad(4, 21), title: 'Tiradentes', shortTitle: 'Tiradentes', kind: 'feriado', tip: 'Aviso de feriado + dica rápida de história para vestibulandos.' },
    { date: pad(4, 28), title: 'Dia da Educação', shortTitle: 'Dia da Educação', kind: 'educacao', tip: 'Depoimento curto de professores ou ex-alunos sobre transformação pela educação.' },
    // Maio
    { date: pad(5, 1), title: 'Dia do Trabalho', shortTitle: 'Dia do Trabalho', kind: 'feriado', tip: 'Homenagem à equipe escolar e aviso de funcionamento.' },
    { date: getNthWeekdayIso(year, 5, 0, 2), title: 'Dia das Mães', shortTitle: 'Dia das Mães', kind: 'comemorativa', tip: 'Reel emocionante com recados espontâneos dos alunos para as mães.' },
    { date: pad(5, 15), title: 'Dia Internacional da Família', shortTitle: 'Dia da Família', kind: 'educacao', tip: 'Fortalecer vínculo escola-família com fotos e bastidores de eventos.' },
    // Junho
    { date: pad(6, 5), title: 'Dia Mundial do Meio Ambiente', shortTitle: 'Meio Ambiente', kind: 'educacao', tip: 'Mostrar projetos ecológicos, hortas ou experimentos de ciências.' },
    { date: pad(6, 12), title: 'Dia dos Namorados', shortTitle: 'Namorados', kind: 'comemorativa', tip: 'Pauta leve para engajamento orgânico nos Stories.' },
    { date: pad(6, 24), title: 'São João / Festa Junina', shortTitle: 'Festa Junina', kind: 'comemorativa', tip: 'Cobertura em Reels dos bastidores, quadrilha e participação das famílias.' },
    // Julho
    { date: pad(7, 20), title: 'Dia do Amigo', shortTitle: 'Dia do Amigo', kind: 'comemorativa', tip: 'Vídeo leve de amizades construídas na escola e no cursinho.' },
    { date: pad(7, 26), title: 'Dia dos Avós', shortTitle: 'Dia dos Avós', kind: 'comemorativa', tip: 'Homenagem afetiva que gera alto compartilhamento entre famílias.' },
    // Agosto
    { date: pad(8, 11), title: 'Dia do Estudante', shortTitle: 'Dia do Estudante', kind: 'educacao', tip: 'Reel protagonista com alunos contando rotina, sonhos e conquistas!' },
    { date: getNthWeekdayIso(year, 8, 0, 2), title: 'Dia dos Pais', shortTitle: 'Dia dos Pais', kind: 'comemorativa', tip: 'Vídeo curto com depoimentos surpresa dos alunos para os pais.' },
    { date: pad(8, 22), title: 'Dia do Folclore', shortTitle: 'Folclore', kind: 'educacao', tip: 'Cobertura das atividades culturais e apresentações em sala.' },
    // Setembro
    { date: pad(9, 7), title: 'Independência do Brasil', shortTitle: 'Independência', kind: 'feriado', tip: 'Aviso de feriado e início do aquecimento para matrículas do próximo ano.' },
    { date: pad(9, 15), title: 'Dia do Cliente', shortTitle: 'Dia do Cliente', kind: 'comemorativa', tip: 'Agradecimento às famílias parceiras + prova social.' },
    { date: pad(9, 21), title: 'Dia da Árvore', shortTitle: 'Dia da Árvore', kind: 'educacao', tip: 'Atividades ao ar livre e projetos ambientais da instituição.' },
    { date: pad(9, 22), title: 'Início da Primavera', shortTitle: 'Primavera', kind: 'comemorativa', tip: 'Abertura visual da temporada de matrículas e visitas guiadas.' },
    // Outubro
    { date: pad(10, 12), title: 'N. Sra. Aparecida & Dia das Crianças', shortTitle: 'Dia das Crianças', kind: 'feriado', tip: 'Semana da Criança: Reels divertidos com brincadeiras e depoimentos.' },
    { date: pad(10, 15), title: 'Dia do Professor', shortTitle: 'Dia do Professor', kind: 'educacao', tip: 'Uma das datas mais fortes do ano: homenagem real aos professores da casa!' },
    { date: pad(10, 29), title: 'Dia Nacional do Livro', shortTitle: 'Dia do Livro', kind: 'educacao', tip: 'Indicações de leitura de professores para ENEM e vestibulares.' },
    { date: pad(10, 31), title: 'Halloween', shortTitle: 'Halloween', kind: 'comemorativa', tip: 'Cobertura criativa das aulas de inglês e fantasias.' },
    // Novembro
    { date: pad(11, 2), title: 'Finados', shortTitle: 'Finados', kind: 'feriado', tip: 'Comunicado institucional sóbrio sobre funcionamento.' },
    { date: pad(11, 15), title: 'Proclamação da República', shortTitle: 'Proclamação', kind: 'feriado', tip: 'Aviso de feriado + pauta de revisão de reta final de vestibulares.' },
    { date: pad(11, 20), title: 'Dia da Consciência Negra', shortTitle: 'Consciência Negra', kind: 'feriado', tip: 'Destacar projetos pedagógicos, debates e mostras culturais da escola.' },
    { date: getLastWeekdayIso(year, 11, 5), title: 'Black Friday / Condições Especiais', shortTitle: 'Black Friday', kind: 'comemorativa', tip: 'Campanha de rematrícula antecipada ou bolsas de estudo.' },
    // Dezembro
    { date: pad(12, 8), title: 'Aniversário de Guarulhos', shortTitle: 'Aniv. Guarulhos', kind: 'feriado', tip: 'Feriado municipal em Guarulhos — ótimo gancho local de pertencimento!' },
    { date: pad(12, 21), title: 'Início do Verão', shortTitle: 'Verão', kind: 'comemorativa', tip: 'Clima de férias + retrospectiva dos melhores momentos do ano letivo.' },
    { date: pad(12, 24), title: 'Véspera de Natal', shortTitle: 'Véspera Natal', kind: 'comemorativa', tip: 'Mensagem calorosa da direção e equipe para todas as famílias.' },
    { date: pad(12, 25), title: 'Natal', shortTitle: 'Natal', kind: 'feriado', tip: 'Post institucional de Feliz Natal.' },
    { date: pad(12, 31), title: 'Réveillon / Virada de Ano', shortTitle: 'Réveillon', kind: 'comemorativa', tip: 'Retrospectiva em Reel das conquistas, eventos e aprovações do ano!' },
    // Datas móveis baseadas na Páscoa
    { date: addDaysToDate(easter, -47), title: 'Carnaval', shortTitle: 'Carnaval', kind: 'feriado', tip: 'Aviso de recesso escolar + atividades lúdicas de carnaval na escola.' },
    { date: addDaysToDate(easter, -2), title: 'Sexta-feira Santa', shortTitle: 'Sexta Santa', kind: 'feriado', tip: 'Comunicado de feriado prolongado para pais e alunos.' },
    { date: isoFromDate(easter), title: 'Páscoa', shortTitle: 'Páscoa', kind: 'comemorativa', tip: 'Mensagem de Páscoa e cobertura das atividades da semana.' },
    { date: addDaysToDate(easter, 60), title: 'Corpus Christi', shortTitle: 'Corpus Christi', kind: 'feriado', tip: 'Aviso de feriado e calendário de provas/simulados.' },
  ];

  return all
    .filter((item) => item.date.startsWith(ym))
    .sort((a, b) => a.date.localeCompare(b.date));
}

function formatWhatsApp(raw) {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function showToast(message, variant = 'success') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  const styles =
    variant === 'error'
      ? 'bg-red-50 text-red-800 border-red-200'
      : variant === 'info'
        ? 'bg-[#FFF5EE] text-[#0F172A] border-[#FFD7BA]'
        : 'bg-[#131316] text-white border-[#27272A]';
  el.className = `pointer-events-auto px-4 py-3 rounded-2xl border shadow-lg text-sm font-medium flex items-center justify-between gap-3 transition-all ${styles}`;
  el.innerHTML = `<span>${escapeHtml(message)}</span>`;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    setTimeout(() => el.remove(), 250);
  }, 3800);
}

function isOpenPreviewMode() {
  return !state.user;
}

function getActiveDataset() {
  if (isOpenPreviewMode()) {
    return {
      clients: PREVIEW_CLIENTS,
      deliverables: PREVIEW_DELIVERABLES,
      briefings: PREVIEW_BRIEFINGS,
      ideas: PREVIEW_IDEAS,
      calendarTasks: PREVIEW_CALENDAR_TASKS,
      accessRequests: [],
      studioOrders: PREVIEW_STUDIO_ORDERS,
    };
  }
  return {
    clients: state.clients,
    deliverables: state.deliverables,
    briefings: state.briefings,
    ideas: state.ideas,
    calendarTasks: state.calendarTasks,
    accessRequests: state.accessRequests,
    studioOrders: state.studioOrders,
  };
}

function requireAuthForMutation() {
  if (state.user) return true;
  showToast('Faça login para salvar alterações no portal.', 'info');
  setRouteView('login', '/login');
  return false;
}

// ========================
// CONSTANTS & MAPS
// ========================

const STATUS_BADGE = {
  ativo: { label: 'Ativo', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  onboarding: { label: 'Onboarding', cls: 'bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]' },
  pausado: { label: 'Pausado', cls: 'bg-slate-100 text-slate-600 border-slate-200' },
};

const DELIVERABLE_STATUS = {
  em_producao: { label: 'Em produção', cls: 'bg-sky-50 text-sky-700 border-sky-200' },
  aguardando_cliente: { label: 'Aguardando você', cls: 'bg-amber-50 text-amber-800 border-amber-200' },
  ajustes: { label: 'Ajustes solicitados', cls: 'bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]' },
  aprovado: { label: 'Aprovado', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
};

const CATEGORY_LABELS = {
  reels: 'Reels',
  campanha: 'Campanha / Ads',
  relatorio: 'Relatório Mensal',
  arte: 'Design / Arte',
};

const BRIEFING_OBJECTIVES = {
  matriculas: 'Captação de Matrículas',
  autoridade: 'Autoridade & Posicionamento',
  evento: 'Evento / Feira / Aula Aberta',
  lancamento: 'Lançamento / Curso Novo',
  institucional: 'Institucional / Aviso',
};

const BRIEFING_FORMATS = {
  reels: 'Reels / Vídeo Curto',
  ads: 'Campanha de Tráfego (Ads)',
  carrossel: 'Carrossel / Artes',
  youtube: 'Vídeo Longo / YouTube',
  cobertura: 'Cobertura Presencial',
};

const BRIEFING_URGENCY = {
  normal: { label: 'Normal', cls: 'bg-slate-100 text-slate-700 border-slate-200' },
  alta: { label: 'Alta prioridade', cls: 'bg-amber-50 text-amber-800 border-amber-200' },
  campanha_critica: { label: 'Campanha crítica', cls: 'bg-red-50 text-red-700 border-red-200' },
};

const BRIEFING_STATUS = {
  recebido: { label: 'Recebido', step: 1, cls: 'bg-amber-50 text-amber-800 border-amber-200' },
  em_analise: { label: 'Em análise', step: 2, cls: 'bg-sky-50 text-sky-700 border-sky-200' },
  precisa_info: { label: 'Precisa de info', step: 2, cls: 'bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]' },
  aprovado_producao: { label: 'Aprovado p/ produção', step: 4, cls: 'bg-sky-50 text-sky-700 border-sky-200' },
  concluido: { label: '✓ Feito / Concluído', step: 5, cls: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  arquivado: { label: 'Arquivado', step: 0, cls: 'bg-slate-100 text-slate-600 border-slate-200' },
};

const BRIEFING_VERDICT = {
  pendente: { label: 'Aguardando parecer', cls: 'bg-slate-100 text-slate-600' },
  viavel: { label: 'Viável — pronto p/ produzir', cls: 'bg-emerald-100 text-emerald-800' },
  ajustar_escopo: { label: 'Ajustar escopo / gancho', cls: 'bg-amber-100 text-amber-900' },
  aguardar_calendario: { label: 'Encaixar no próximo ciclo', cls: 'bg-sky-100 text-sky-800' },
};

const IDEA_CATEGORIES = {
  reels: 'Reels',
  ads: 'Campanha / Ads',
  institucional: 'Institucional',
  bastidores: 'Bastidores da Escola',
  depoimento: 'Depoimento / Prova Social',
};

const IDEA_STATUS = {
  ideia: { label: 'Nova ideia', cls: 'bg-slate-100 text-slate-700 border-slate-200' },
  aprovada_calendario: { label: 'Aprovada p/ pauta', cls: 'bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]' },
  em_producao: { label: 'Em produção', cls: 'bg-sky-50 text-sky-700 border-sky-200' },
  publicada: { label: 'Publicada', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  descartada: { label: 'Arquivada', cls: 'bg-slate-100 text-slate-500 border-slate-200' },
};

const IDEA_PRIORITY = {
  baixa: { label: 'Baixa', cls: 'text-slate-500' },
  media: { label: 'Média', cls: 'text-amber-700' },
  alta: { label: 'Alta', cls: 'text-[#FF7314]' },
};

const REQUEST_STATUS = {
  pendente: { label: 'Pendente', cls: 'bg-amber-50 text-amber-800 border-amber-200' },
  aprovado: { label: 'Aprovado', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  recusado: { label: 'Recusado', cls: 'bg-red-50 text-red-700 border-red-200' },
};

// ========================
// LOGIN & AUTH HANDLERS (UNIFIED PASSWORD-ONLY)
// ========================

const ADMIN_LOGIN_ALIASES = new Set(['admin', 'gabriel', 'yuuki', 'gabriel yuuki', 'administrador', ADMIN_EMAIL]);

function resolveAdminLoginEmail(rawInput) {
  const normalized = String(rawInput || '')
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  if (ADMIN_LOGIN_ALIASES.has(normalized)) {
    return ADMIN_EMAIL;
  }
  return '';
}

function resolveUnifiedLoginEmail(rawInput) {
  const adminEmail = resolveAdminLoginEmail(rawInput);
  if (adminEmail) return adminEmail;
  return loginNameToEmail(rawInput);
}

function mapAuthErrorMessage(err) {
  const code = err?.code || '';
  if (code === 'auth/operation-not-allowed') {
    return 'Login por senha temporariamente indisponível. Fale com a equipe Yuuki.';
  }
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Login ou senha incorretos. Verifique os dados e tente novamente.';
  }
  if (code === 'auth/user-disabled') {
    return 'Este acesso foi desativado. Fale com a equipe Yuuki.';
  }
  if (code === 'auth/too-many-requests') {
    return 'Muitas tentativas em sequência. Aguarde alguns instantes e tente novamente.';
  }
  if (code === 'auth/network-request-failed') {
    return 'Sem conexão com a internet. Verifique sua rede e tente novamente.';
  }
  return 'Não foi possível concluir o login agora. Tente novamente em instantes.';
}

async function handleUnifiedPasswordSignIn(loginInput, password) {
  const rawLogin = String(loginInput || '').trim();
  state.loginInput = rawLogin;
  const email = resolveUnifiedLoginEmail(rawLogin);

  if (!email) {
    state.authError = 'Informe seu login para entrar.';
    render();
    return;
  }
  if (!password || password.length < 6) {
    state.authError = 'A senha precisa ter no mínimo 6 caracteres.';
    render();
    return;
  }

  state.signingIn = true;
  state.authSwitching = true;
  state.authError = null;
  render();

  try {
    if (auth.currentUser) {
      clearListeners();
      await signOut(auth);
    }
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const emailLower = (cred.user.email || '').trim().toLowerCase();
    state.user = cred.user;
    state.isAdmin = Boolean(cred.user.emailVerified && emailLower === ADMIN_EMAIL);
    state.previewClientId = null;
    state.adminSelectedClientId = null;
    state.clientTab = 'calendar';
    if (!IS_GH_PAGES) window.history.replaceState({}, '', state.isAdmin ? '/admin' : '/portal');
    attachListeners(cred.user);
  } catch (err) {
    state.authError = mapAuthErrorMessage(err);
  } finally {
    state.authSwitching = false;
    state.signingIn = false;
    render();
  }
}

async function provisionClientAuthPassword(email, password, displayName) {
  if (!state.user) {
    throw new Error('Faça login como administrador primeiro.');
  }
  const idToken = await state.user.getIdToken();
  const resp = await fetch(apiUrl('/api/admin/provision-client-auth'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({ email, password, displayName }),
  });
  const body = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    throw new Error(body.error || 'Erro ao configurar senha no servidor.');
  }
  return body;
}

const adminStudio = createAdminStudioController({
  getState: () => state,
  requireAuth: () => requireAuthForMutation(),
  showToast: (msg, variant) => showToast(msg, variant),
  closeModal: () => closeModal(),
  escapeHtml: (v) => escapeHtml(v),
  onBillingUpdated: (settings) => {
    state.billingSettings = settings;
    render();
  },
  onOrdersLoaded: (orders) => {
    state.studioOrders = orders;
    render();
  },
  onConvertToMonthlyClient: (order) => {
    openClientModal(null, {
      name: order.organizationName || '',
      contactName: order.contactName || '',
      whatsapp: order.whatsapp || '',
      notes: `Convertido do Estúdio de Edições (Pedido ${order.trackingCode}: "${order.title}"). E-mail: ${order.email || ''}`,
    });
  },
});

async function handleSignOut() {
  clearListeners();
  state.clients = [];
  state.deliverables = [];
  state.briefings = [];
  state.ideas = [];
  state.calendarTasks = [];
  state.accessRequests = [];
  state.studioOrders = [];
  state.billingSettings = null;
  state.previewClientId = null;
  state.adminSelectedClientId = null;
  state.adminShowRequests = false;
  state.adminShowStudioHub = false;
  state.editingCalTaskId = null;
  state.unverifiedAuthError = false;
  state.authError = null;
  state.user = null;
  state.isAdmin = false;
  await signOut(auth);
  setRouteView('login', '/login');
}

function attachListeners(user) {
  clearListeners();
  if (!user) return;

  const emailLower = (user.email || '').trim().toLowerCase();
  const isAdmin = Boolean(user.emailVerified && emailLower === ADMIN_EMAIL);
  state.isAdmin = isAdmin;
  state.unverifiedAuthError = false;

  if (!user.emailVerified) {
    state.unverifiedAuthError = true;
    state.loadingData = false;
    render();
    return;
  }

  state.loadingData = true;
  render();

  const clientsQuery = isAdmin
    ? collection(db, 'clients')
    : query(collection(db, 'clients'), where('clientEmail', '==', emailLower));

  const deliverablesQuery = isAdmin
    ? collection(db, 'deliverables')
    : query(collection(db, 'deliverables'), where('clientEmail', '==', emailLower));

  const briefingsQuery = isAdmin
    ? collection(db, 'briefings')
    : query(collection(db, 'briefings'), where('clientEmail', '==', emailLower));

  const ideasQuery = isAdmin
    ? collection(db, 'ideas')
    : query(collection(db, 'ideas'), where('clientEmail', '==', emailLower));

  const calendarTasksQuery = isAdmin
    ? collection(db, 'calendarTasks')
    : query(collection(db, 'calendarTasks'), where('clientEmail', '==', emailLower));

  const requestsQuery = isAdmin
    ? collection(db, 'accessRequests')
    : query(collection(db, 'accessRequests'), where('ownerId', '==', user.uid));

  const loadedCols = new Set();
  const markLoaded = (colName) => {
    loadedCols.add(colName);
    if (loadedCols.has('clients') && loadedCols.size >= 4) {
      state.loadingData = false;
    }
    render();
  };

  const handleListenerErr = (err, colName) => {
    console.error(`Firestore listener error (${colName}):`, err);
    loadedCols.add(colName);
    if (loadedCols.has('clients') || loadedCols.size >= 4) {
      state.loadingData = false;
    }
    render();
  };

  unsubClients = onSnapshot(
    clientsQuery,
    (snap) => {
      state.clients = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (a.name || '').localeCompare(b.name || '', 'pt-BR'));
      markLoaded('clients');
    },
    (err) => handleListenerErr(err, 'clients')
  );

  unsubDeliverables = onSnapshot(
    deliverablesQuery,
    (snap) => {
      state.deliverables = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => toMillis(b.updatedAt) - toMillis(a.updatedAt));
      markLoaded('deliverables');
    },
    (err) => handleListenerErr(err, 'deliverables')
  );

  unsubBriefings = onSnapshot(
    briefingsQuery,
    (snap) => {
      state.briefings = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => toMillis(b.updatedAt) - toMillis(a.updatedAt));
      markLoaded('briefings');
    },
    (err) => handleListenerErr(err, 'briefings')
  );

  unsubIdeas = onSnapshot(
    ideasQuery,
    (snap) => {
      state.ideas = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => toMillis(b.updatedAt) - toMillis(a.updatedAt));
      markLoaded('ideas');
    },
    (err) => handleListenerErr(err, 'ideas')
  );

  unsubCalendarTasks = onSnapshot(
    calendarTasksQuery,
    (snap) => {
      state.calendarTasks = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (a.date || '').localeCompare(b.date || '') || toMillis(a.createdAt) - toMillis(b.createdAt));
      render();
    },
    (err) => handleListenerErr(err, 'calendarTasks')
  );

  unsubRequests = onSnapshot(
    requestsQuery,
    (snap) => {
      state.accessRequests = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
      render();
    },
    (err) => handleListenerErr(err, 'accessRequests')
  );

  if (isAdmin) {
    unsubStudioOrders = onSnapshot(
      collection(db, 'studioOrders'),
      (snap) => {
        state.studioOrders = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => toMillis(b.updatedAt) - toMillis(a.updatedAt));
        render();
      },
      (err) => handleListenerErr(err, 'studioOrders')
    );
    adminStudio.loadBillingSettings();
    adminStudio.loadStudioOrders(false);
  }
}

onAuthStateChanged(auth, (user) => {
  if (state.authSwitching) return;
  state.authReady = true;
  state.user = user;
  if (user) {
    attachListeners(user);
  } else {
    clearListeners();
    state.isAdmin = false;
    state.clients = [];
    state.deliverables = [];
    state.briefings = [];
    state.ideas = [];
    state.calendarTasks = [];
    state.accessRequests = [];
    state.studioOrders = [];
    state.billingSettings = null;
    state.previewClientId = null;
    state.adminSelectedClientId = null;
    state.adminShowStudioHub = false;
    state.unverifiedAuthError = false;
    state.loadingData = false;
    render();
  }
});

// ========================
// DATA MUTATIONS (Gated by Real Auth)
// ========================

async function seedPortfolioClients() {
  if (!requireAuthForMutation(true)) return;
  const presets = PREVIEW_CLIENTS.map(({ id: _omit, ...rest }) => rest);
  const existingEmails = new Set(state.clients.map((c) => (c.clientEmail || '').toLowerCase()));
  let created = 0;

  try {
    for (const item of presets) {
      if (existingEmails.has(item.clientEmail.toLowerCase())) continue;
      const clientRef = await addDoc(collection(db, 'clients'), {
        ...item,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      created += 1;

      if (created === 1) {
        await addDoc(collection(db, 'deliverables'), {
          clientId: clientRef.id,
          clientName: item.name,
          clientEmail: item.clientEmail,
          title: 'Reel — Tour pelos laboratórios e rotina escolar',
          category: 'reels',
          status: 'aguardando_cliente',
          dueDate: addDaysIso(3),
          previewUrl: 'https://instagram.com/agencia.yuuki',
          description: 'Edição finalizada com legenda dinâmica e chamada para agendamento de visita.',
          clientFeedback: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        await addDoc(collection(db, 'ideas'), {
          clientId: clientRef.id,
          clientName: item.name,
          clientEmail: item.clientEmail,
          title: 'Reel: "3 perguntas que todo pai faz na visita à escola"',
          hook: 'Começar no portão da escola com a coordenadora respondendo de forma direta sobre acolhimento, segurança e ensino médio.',
          category: 'reels',
          status: 'aprovada_calendario',
          priority: 'alta',
          authorRole: 'agencia',
          authorUid: state.user.uid,
          authorName: state.user.displayName || 'Gabriel Yuuki',
          authorEmail: (state.user.email || '').toLowerCase(),
          upvoterIds: [],
          upvoteCount: 0,
          targetMonth: currentMonthStr(),
          referenceUrl: '',
          agencyNotes: 'Gravação rápida de 15 min com microfone lapela — ótimo para rodar em tráfego local.',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }
    showToast(created > 0 ? `${created} perfis carregados (Colégio Canadá, Curso Poliedro Guarulhos e Almir Vieira)! Clique em "Definir Senha" em cada card.` : 'Os 3 perfis já estão cadastrados.');
  } catch (err) {
    showToast('Erro ao carregar clientes base.', 'error');
    handleFirestoreError(err, OperationType.CREATE, 'clients');
  }
}

async function saveClientForm(data, existingId = null) {
  if (!requireAuthForMutation(true)) return;
  const resolvedEmail = loginNameToEmail(data.clientEmail || data.name);
  if (!resolvedEmail) {
    showToast('Informe o login (nome da escola ou professor).', 'error');
    return;
  }

  const optionalPassword = String(data.clientPassword || '');
  if (optionalPassword && optionalPassword.length < 6) {
    showToast('A senha do cliente precisa ter no mínimo 6 caracteres.', 'error');
    return;
  }

  const payload = {
    name: data.name.trim(),
    segment: data.segment.trim(),
    clientEmail: resolvedEmail,
    status: data.status,
    plan: data.plan.trim() || 'Gestão de Marketing Educacional',
    monthlyReelsGoal: Math.max(0, Math.min(100, Number.parseInt(data.monthlyReelsGoal, 10) || 0)),
    contactName: (data.contactName || '').trim(),
    whatsapp: (data.whatsapp || '').trim(),
    instagram: (data.instagram || '').trim(),
    logoUrl: (data.logoUrl || '').trim(),
    notes: (data.notes || '').trim(),
    driveUrl: (data.driveUrl || '').trim(),
    canvaUrl: (data.canvaUrl || '').trim(),
    adsReportUrl: (data.adsReportUrl || '').trim(),
    brandGuidelines: (data.brandGuidelines || '').trim(),
    updatedAt: serverTimestamp(),
  };

  try {
    if (existingId) {
      const batch = writeBatch(db);
      batch.update(doc(db, 'clients', existingId), payload);
      const syncCollections = [
        ['deliverables', state.deliverables],
        ['briefings', state.briefings],
        ['ideas', state.ideas],
        ['calendarTasks', state.calendarTasks],
      ];
      for (const [colName, list] of syncCollections) {
        for (const item of list.filter((x) => x.clientId === existingId)) {
          if (item.clientEmail !== payload.clientEmail || item.clientName !== payload.name) {
            batch.update(doc(db, colName, item.id), {
              clientEmail: payload.clientEmail,
              clientName: payload.name,
              updatedAt: serverTimestamp(),
            });
          }
        }
      }
      await batch.commit();
    } else {
      await addDoc(collection(db, 'clients'), { ...payload, createdAt: serverTimestamp() });
    }

    if (optionalPassword) {
      try {
        await provisionClientAuthPassword(payload.clientEmail, optionalPassword, payload.name);
        showToast(existingId ? 'Cliente e senha atualizados com sucesso!' : 'Cliente cadastrado e senha criada!');
      } catch (pwdErr) {
        showToast(`Cliente salvo, mas a senha falhou: ${pwdErr.message}`, 'error');
      }
    } else {
      showToast(existingId ? 'Cliente atualizado com sucesso.' : 'Novo cliente cadastrado!');
    }
    closeModal();
  } catch (err) {
    showToast('Não foi possível salvar os dados do cliente. Verifique os links (https://).', 'error');
    handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, 'clients');
  }
}

async function removeClient(clientId, name) {
  if (!requireAuthForMutation(true)) return;
  if (!window.confirm(`Remover "${name}" junto com entregas, briefings, tarefas e ideias vinculadas?`)) return;
  try {
    const batch = writeBatch(db);
    state.deliverables.filter((d) => d.clientId === clientId).forEach((d) => batch.delete(doc(db, 'deliverables', d.id)));
    state.briefings.filter((b) => b.clientId === clientId).forEach((b) => batch.delete(doc(db, 'briefings', b.id)));
    state.ideas.filter((i) => i.clientId === clientId).forEach((i) => batch.delete(doc(db, 'ideas', i.id)));
    state.calendarTasks.filter((t) => t.clientId === clientId).forEach((t) => batch.delete(doc(db, 'calendarTasks', t.id)));
    batch.delete(doc(db, 'clients', clientId));
    await batch.commit();
    if (state.previewClientId === clientId) state.previewClientId = null;
    if (state.adminSelectedClientId === clientId) state.adminSelectedClientId = null;
    showToast('Cliente e dados vinculados removidos.');
  } catch (err) {
    showToast('Erro ao remover cliente.', 'error');
    handleFirestoreError(err, OperationType.DELETE, `clients/${clientId}`);
  }
}

async function quickUpdateClientStatus(clientId, status) {
  if (!requireAuthForMutation(true)) return;
  try {
    await updateDoc(doc(db, 'clients', clientId), {
      status,
      updatedAt: serverTimestamp(),
    });
    showToast('Status do cliente atualizado.');
  } catch (err) {
    showToast('Erro ao atualizar status do cliente.', 'error');
    handleFirestoreError(err, OperationType.UPDATE, `clients/${clientId}`);
  }
}

async function saveDeliverableForm(data, existingId = null) {
  if (!requireAuthForMutation(true)) return;
  const client = state.clients.find((c) => c.id === data.clientId);
  if (!client) {
    showToast('Selecione um cliente válido.', 'error');
    return;
  }

  const payload = {
    clientId: client.id,
    clientName: client.name,
    clientEmail: client.clientEmail.toLowerCase(),
    title: data.title.trim(),
    category: data.category,
    status: data.status,
    dueDate: (data.dueDate || '').trim(),
    previewUrl: (data.previewUrl || '').trim(),
    description: (data.description || '').trim(),
    clientFeedback: (data.clientFeedback || '').trim(),
    updatedAt: serverTimestamp(),
  };

  try {
    if (existingId) {
      await updateDoc(doc(db, 'deliverables', existingId), payload);
      showToast('Entrega atualizada.');
    } else {
      await addDoc(collection(db, 'deliverables'), { ...payload, createdAt: serverTimestamp() });
      showToast('Entrega criada para o cliente.');
    }
    closeModal();
  } catch (err) {
    showToast('Erro ao salvar entrega.', 'error');
    handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, 'deliverables');
  }
}

async function removeDeliverable(deliverableId) {
  if (!requireAuthForMutation(true)) return;
  if (!window.confirm('Excluir esta entrega permanentemente?')) return;
  try {
    await deleteDoc(doc(db, 'deliverables', deliverableId));
    showToast('Entrega excluída.');
  } catch (err) {
    showToast('Erro ao excluir entrega.', 'error');
    handleFirestoreError(err, OperationType.DELETE, `deliverables/${deliverableId}`);
  }
}

async function quickUpdateDeliverable(deliverableId, patch, toastMsg = 'Entrega atualizada.') {
  if (!requireAuthForMutation(true)) return;
  try {
    await updateDoc(doc(db, 'deliverables', deliverableId), {
      ...patch,
      updatedAt: serverTimestamp(),
    });
    showToast(toastMsg);
  } catch (err) {
    showToast('Erro ao atualizar entrega.', 'error');
    handleFirestoreError(err, OperationType.UPDATE, `deliverables/${deliverableId}`);
  }
}

async function clientReviewDeliverable(deliverableId, newStatus, feedbackText = '') {
  if (!requireAuthForMutation(false)) return;
  try {
    await updateDoc(doc(db, 'deliverables', deliverableId), {
      status: newStatus,
      clientFeedback: feedbackText.trim(),
      updatedAt: serverTimestamp(),
    });
    state.revisionTargetId = null;
    showToast(newStatus === 'aprovado' ? 'Entrega aprovada!' : 'Pedido de ajuste enviado!');
    render();
  } catch (err) {
    showToast('Não foi possível registrar sua revisão.', 'error');
    handleFirestoreError(err, OperationType.UPDATE, `deliverables/${deliverableId}`);
  }
}

async function saveBriefingForm(data, clientRecord, existingItem = null) {
  if (!requireAuthForMutation(state.isAdmin)) return;
  const user = state.user;
  if (!user || !clientRecord) return;
  const coreMessageVal = String(data.coreMessage ?? existingItem?.coreMessage ?? '').trim();

  try {
    if (existingItem && !state.isAdmin) {
      await updateDoc(doc(db, 'briefings', existingItem.id), {
        title: data.title.trim(),
        objective: data.objective,
        format: data.format,
        targetAudience: data.targetAudience.trim(),
        coreMessage: coreMessageVal,
        cta: (data.cta || '').trim(),
        referenceUrl: (data.referenceUrl || '').trim(),
        desiredDate: (data.desiredDate || '').trim(),
        urgency: data.urgency,
        status: 'recebido',
        updatedAt: serverTimestamp(),
      });
      showToast('Briefing atualizado e reenviado para análise!');
    } else if (existingItem && state.isAdmin) {
      await updateDoc(doc(db, 'briefings', existingItem.id), {
        clientId: clientRecord.id,
        clientName: clientRecord.name,
        clientEmail: clientRecord.clientEmail.toLowerCase(),
        title: data.title.trim(),
        objective: data.objective,
        format: data.format,
        targetAudience: data.targetAudience.trim(),
        coreMessage: coreMessageVal,
        cta: (data.cta || '').trim(),
        referenceUrl: (data.referenceUrl || '').trim(),
        desiredDate: (data.desiredDate || '').trim(),
        urgency: data.urgency,
        status: data.status,
        agencyVerdict: data.agencyVerdict,
        agencyAnalysis: (data.agencyAnalysis || '').trim(),
        linkedDeliverableId: existingItem.linkedDeliverableId || '',
        updatedAt: serverTimestamp(),
      });
      showToast('Análise de briefing salva!');
    } else {
      await addDoc(collection(db, 'briefings'), {
        clientId: clientRecord.id,
        clientName: clientRecord.name,
        clientEmail: clientRecord.clientEmail.toLowerCase(),
        createdByUid: user.uid,
        title: data.title.trim(),
        objective: data.objective,
        format: data.format,
        targetAudience: data.targetAudience.trim(),
        coreMessage: coreMessageVal,
        cta: (data.cta || '').trim(),
        referenceUrl: (data.referenceUrl || '').trim(),
        desiredDate: (data.desiredDate || '').trim(),
        urgency: data.urgency,
        status: state.isAdmin ? (data.status || 'em_analise') : 'recebido',
        agencyVerdict: state.isAdmin ? (data.agencyVerdict || 'pendente') : 'pendente',
        agencyAnalysis: state.isAdmin ? (data.agencyAnalysis || '').trim() : '',
        linkedDeliverableId: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      showToast(data.desiredDate ? 'Briefing enviado e marcado no calendário!' : 'Solicitação de briefing enviada!');
    }
    closeModal();
  } catch (err) {
    showToast('Erro ao salvar briefing. Verifique os campos.', 'error');
    handleFirestoreError(err, existingItem ? OperationType.UPDATE : OperationType.CREATE, 'briefings');
  }
}

async function removeBriefing(briefingId) {
  if (!requireAuthForMutation(state.isAdmin)) return;
  if (!window.confirm('Excluir esta solicitação de briefing?')) return;
  try {
    await deleteDoc(doc(db, 'briefings', briefingId));
    showToast('Briefing excluído.');
  } catch (err) {
    showToast('Erro ao excluir briefing.', 'error');
    handleFirestoreError(err, OperationType.DELETE, `briefings/${briefingId}`);
  }
}

async function quickUpdateBriefing(briefingId, patch, toastMsg = 'Briefing atualizado.') {
  if (!requireAuthForMutation(true)) return;
  try {
    await updateDoc(doc(db, 'briefings', briefingId), {
      ...patch,
      updatedAt: serverTimestamp(),
    });
    showToast(toastMsg);
  } catch (err) {
    showToast('Erro ao atualizar briefing.', 'error');
    handleFirestoreError(err, OperationType.UPDATE, `briefings/${briefingId}`);
  }
}

async function promoteBriefingToDeliverable(briefing) {
  if (!requireAuthForMutation(true)) return;
  const categoryMap = { reels: 'reels', ads: 'campanha', carrossel: 'arte', youtube: 'reels', cobertura: 'reels' };
  const descParts = [
    briefing.coreMessage,
    briefing.targetAudience ? `Público: ${briefing.targetAudience}` : '',
    briefing.cta ? `CTA: ${briefing.cta}` : '',
  ].filter(Boolean);
  try {
    const delRef = await addDoc(collection(db, 'deliverables'), {
      clientId: briefing.clientId,
      clientName: briefing.clientName,
      clientEmail: briefing.clientEmail.toLowerCase(),
      title: briefing.title.slice(0, 140),
      category: categoryMap[briefing.format] || 'reels',
      status: 'em_producao',
      dueDate: briefing.desiredDate || '',
      previewUrl: briefing.referenceUrl || '',
      description: descParts.join(' | ').slice(0, 1000),
      clientFeedback: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await updateDoc(doc(db, 'briefings', briefing.id), {
      status: 'aprovado_producao',
      agencyVerdict: briefing.agencyVerdict === 'pendente' ? 'viavel' : briefing.agencyVerdict,
      linkedDeliverableId: delRef.id,
      updatedAt: serverTimestamp(),
    });
    showToast('Briefing promovido para Entregas!');
  } catch (err) {
    showToast('Erro ao promover briefing.', 'error');
    handleFirestoreError(err, OperationType.CREATE, 'deliverables');
  }
}

async function saveCalendarTask(data, clientRecord) {
  if (!requireAuthForMutation(state.isAdmin)) return;
  const user = state.user;
  if (!user || !clientRecord) return;
  const title = String(data.title || '').trim();
  const date = String(data.date || '').trim();
  if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    showToast('Informe o título e a data da tarefa.', 'error');
    return;
  }
  try {
    await addDoc(collection(db, 'calendarTasks'), {
      clientId: clientRecord.id,
      clientName: clientRecord.name,
      clientEmail: clientRecord.clientEmail.toLowerCase(),
      createdByUid: user.uid,
      title: title.slice(0, 140),
      date,
      done: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    state.calendarMonth = date.slice(0, 7);
    state.selectedCalendarDate = date;
    showToast('Tarefa adicionada ao calendário!');
    render();
  } catch (err) {
    showToast('Erro ao adicionar tarefa.', 'error');
    handleFirestoreError(err, OperationType.CREATE, 'calendarTasks');
  }
}

async function toggleCalendarTaskDone(task) {
  if (!requireAuthForMutation(state.isAdmin)) return;
  try {
    await updateDoc(doc(db, 'calendarTasks', task.id), {
      done: !task.done,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    showToast('Erro ao atualizar tarefa.', 'error');
    handleFirestoreError(err, OperationType.UPDATE, `calendarTasks/${task.id}`);
  }
}

async function removeCalendarTask(taskId) {
  if (!requireAuthForMutation(state.isAdmin)) return;
  try {
    await deleteDoc(doc(db, 'calendarTasks', taskId));
    if (state.editingCalTaskId === taskId) state.editingCalTaskId = null;
    showToast('Tarefa removida.');
  } catch (err) {
    showToast('Erro ao remover tarefa.', 'error');
    handleFirestoreError(err, OperationType.DELETE, `calendarTasks/${taskId}`);
  }
}

async function updateCalendarTask(taskId, title, date) {
  if (!requireAuthForMutation(state.isAdmin)) return;
  const cleanTitle = String(title || '').trim();
  const cleanDate = String(date || '').trim();
  if (!cleanTitle || !/^\d{4}-\d{2}-\d{2}$/.test(cleanDate)) {
    showToast('Informe o título e uma data válida.', 'error');
    return;
  }
  try {
    await updateDoc(doc(db, 'calendarTasks', taskId), {
      title: cleanTitle.slice(0, 140),
      date: cleanDate,
      updatedAt: serverTimestamp(),
    });
    state.editingCalTaskId = null;
    state.calendarMonth = cleanDate.slice(0, 7);
    state.selectedCalendarDate = cleanDate;
    showToast('Tarefa atualizada!');
    render();
  } catch (err) {
    showToast('Erro ao editar tarefa.', 'error');
    handleFirestoreError(err, OperationType.UPDATE, `calendarTasks/${taskId}`);
  }
}

async function saveIdeaForm(data, clientRecord, existingItem = null) {
  if (!requireAuthForMutation(state.isAdmin)) return;
  const user = state.user;
  if (!user || !clientRecord) return;

  try {
    if (existingItem && !state.isAdmin) {
      await updateDoc(doc(db, 'ideas', existingItem.id), {
        title: data.title.trim(),
        hook: (data.hook || '').trim(),
        category: data.category,
        priority: data.priority,
        targetMonth: (data.targetMonth || '').trim(),
        referenceUrl: (data.referenceUrl || '').trim(),
        updatedAt: serverTimestamp(),
      });
      showToast('Ideia atualizada!');
    } else if (existingItem && state.isAdmin) {
      await updateDoc(doc(db, 'ideas', existingItem.id), {
        clientId: clientRecord.id,
        clientName: clientRecord.name,
        clientEmail: clientRecord.clientEmail.toLowerCase(),
        title: data.title.trim(),
        hook: (data.hook || '').trim(),
        category: data.category,
        status: data.status,
        priority: data.priority,
        targetMonth: (data.targetMonth || '').trim(),
        referenceUrl: (data.referenceUrl || '').trim(),
        agencyNotes: (data.agencyNotes || '').trim(),
        updatedAt: serverTimestamp(),
      });
      showToast('Ideia atualizada no banco!');
    } else {
      await addDoc(collection(db, 'ideas'), {
        clientId: clientRecord.id,
        clientName: clientRecord.name,
        clientEmail: clientRecord.clientEmail.toLowerCase(),
        title: data.title.trim(),
        hook: (data.hook || '').trim(),
        category: data.category,
        status: state.isAdmin ? (data.status || 'ideia') : 'ideia',
        priority: data.priority || 'media',
        authorRole: state.isAdmin ? 'agencia' : 'cliente',
        authorUid: user.uid,
        authorName: (user.displayName || (state.isAdmin ? 'Equipe Yuuki' : clientRecord.contactName || clientRecord.name)).slice(0, 120),
        authorEmail: (user.email || '').trim().toLowerCase(),
        upvoterIds: [],
        upvoteCount: 0,
        targetMonth: (data.targetMonth || '').trim(),
        referenceUrl: (data.referenceUrl || '').trim(),
        agencyNotes: state.isAdmin ? (data.agencyNotes || '').trim() : '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      showToast('Nova ideia adicionada!');
    }
    closeModal();
  } catch (err) {
    showToast('Erro ao salvar ideia.', 'error');
    handleFirestoreError(err, existingItem ? OperationType.UPDATE : OperationType.CREATE, 'ideas');
  }
}

async function toggleIdeaUpvote(idea) {
  if (!requireAuthForMutation(state.isAdmin)) return;
  const uid = state.user?.uid;
  if (!uid) return;
  const currentIds = Array.isArray(idea.upvoterIds) ? idea.upvoterIds : [];
  const hasVoted = currentIds.includes(uid);
  const nextIds = hasVoted ? currentIds.filter((x) => x !== uid) : [...currentIds, uid];
  const nextCount = hasVoted ? Math.max(0, (idea.upvoteCount || 0) - 1) : (idea.upvoteCount || 0) + 1;

  try {
    await updateDoc(doc(db, 'ideas', idea.id), {
      upvoterIds: nextIds,
      upvoteCount: nextCount,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    showToast('Não foi possível registrar seu voto agora.', 'error');
    handleFirestoreError(err, OperationType.UPDATE, `ideas/${idea.id}`);
  }
}

async function quickUpdateIdeaStatus(ideaId, status) {
  if (!requireAuthForMutation(true)) return;
  try {
    await updateDoc(doc(db, 'ideas', ideaId), { status, updatedAt: serverTimestamp() });
    showToast('Status da ideia atualizado.');
  } catch (err) {
    showToast('Erro ao atualizar status.', 'error');
    handleFirestoreError(err, OperationType.UPDATE, `ideas/${ideaId}`);
  }
}

async function quickUpdateIdeaField(ideaId, patch, toastMsg = 'Ideia atualizada.') {
  if (!requireAuthForMutation(true)) return;
  try {
    await updateDoc(doc(db, 'ideas', ideaId), { ...patch, updatedAt: serverTimestamp() });
    showToast(toastMsg);
  } catch (err) {
    showToast('Erro ao atualizar ideia.', 'error');
    handleFirestoreError(err, OperationType.UPDATE, `ideas/${ideaId}`);
  }
}

async function quickCreateIdea(title, category, clientRecord) {
  if (!requireAuthForMutation(true)) return;
  const user = state.user;
  const cleanTitle = String(title || '').trim();
  if (!user || !clientRecord || !cleanTitle) return;
  try {
    await addDoc(collection(db, 'ideas'), {
      clientId: clientRecord.id,
      clientName: clientRecord.name,
      clientEmail: clientRecord.clientEmail.toLowerCase(),
      title: cleanTitle.slice(0, 140),
      hook: '',
      category: category || 'reels',
      status: 'ideia',
      priority: 'media',
      authorRole: 'agencia',
      authorUid: user.uid,
      authorName: (user.displayName || 'Equipe Yuuki').slice(0, 120),
      authorEmail: (user.email || '').trim().toLowerCase(),
      upvoterIds: [],
      upvoteCount: 0,
      targetMonth: currentMonthStr(),
      referenceUrl: '',
      agencyNotes: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    showToast('Ideia adicionada!');
  } catch (err) {
    showToast('Erro ao adicionar ideia.', 'error');
    handleFirestoreError(err, OperationType.CREATE, 'ideas');
  }
}

async function promoteIdeaToDeliverable(idea) {
  if (!requireAuthForMutation(true)) return;
  const categoryMap = { reels: 'reels', ads: 'campanha', institucional: 'reels', bastidores: 'reels', depoimento: 'reels' };
  try {
    await addDoc(collection(db, 'deliverables'), {
      clientId: idea.clientId,
      clientName: idea.clientName,
      clientEmail: idea.clientEmail.toLowerCase(),
      title: idea.title.slice(0, 140),
      category: categoryMap[idea.category] || 'reels',
      status: 'em_producao',
      dueDate: '',
      previewUrl: idea.referenceUrl || '',
      description: `${idea.hook || ''}${idea.agencyNotes ? ` | Nota Yuuki: ${idea.agencyNotes}` : ''}`.trim().slice(0, 1000),
      clientFeedback: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await updateDoc(doc(db, 'ideas', idea.id), { status: 'em_producao', updatedAt: serverTimestamp() });
    showToast('Ideia enviada para produção (Entregas)!');
  } catch (err) {
    showToast('Erro ao enviar ideia para produção.', 'error');
    handleFirestoreError(err, OperationType.CREATE, 'deliverables');
  }
}

async function softDeleteIdea(idea) {
  if (!requireAuthForMutation(state.isAdmin)) return;
  const user = state.user;
  if (!user || !idea) return;
  const msg = state.isAdmin
    ? 'Mover esta ideia para a aba Apagadas? Você poderá restaurá-la depois.'
    : 'Apagar esta ideia do seu Banco de Ideias?';
  if (!window.confirm(msg)) return;

  const actorName = (
    user.displayName ||
    (state.isAdmin ? 'Equipe Yuuki' : idea.clientName || 'Cliente')
  ).slice(0, 120);

  try {
    await updateDoc(doc(db, 'ideas', idea.id), {
      deleted: true,
      deletedAt: serverTimestamp(),
      deletedByUid: user.uid,
      deletedByName: actorName,
      deletedByRole: state.isAdmin ? 'agencia' : 'cliente',
      updatedAt: serverTimestamp(),
    });
    showToast(state.isAdmin ? 'Ideia movida para Apagadas.' : 'Ideia apagada do Banco de Ideias.');
  } catch (err) {
    showToast('Erro ao apagar ideia.', 'error');
    handleFirestoreError(err, OperationType.UPDATE, `ideas/${idea.id}`);
  }
}

async function restoreIdea(idea) {
  if (!requireAuthForMutation(true)) return;
  if (!idea) return;
  try {
    await updateDoc(doc(db, 'ideas', idea.id), {
      deleted: false,
      deletedAt: null,
      deletedByUid: '',
      deletedByName: '',
      deletedByRole: '',
      updatedAt: serverTimestamp(),
    });
    showToast('Ideia restaurada para o Banco de Ideias!');
  } catch (err) {
    showToast('Erro ao restaurar ideia.', 'error');
    handleFirestoreError(err, OperationType.UPDATE, `ideas/${idea.id}`);
  }
}

async function hardDeleteIdea(ideaId) {
  if (!requireAuthForMutation(true)) return;
  if (!window.confirm('Excluir esta ideia DEFINITIVAMENTE? Essa ação não pode ser desfeita.')) return;
  try {
    await deleteDoc(doc(db, 'ideas', ideaId));
    showToast('Ideia excluída definitivamente.');
  } catch (err) {
    showToast('Erro ao excluir ideia.', 'error');
    handleFirestoreError(err, OperationType.DELETE, `ideas/${ideaId}`);
  }
}

async function clientUpdateContact(clientId, contactName, whatsapp, instagram) {
  if (!requireAuthForMutation(false)) return;
  try {
    await updateDoc(doc(db, 'clients', clientId), {
      contactName: contactName.trim(),
      whatsapp: whatsapp.trim(),
      instagram: instagram.trim(),
      updatedAt: serverTimestamp(),
    });
    state.editingProfile = false;
    showToast('Dados de contato atualizados.');
    render();
  } catch (err) {
    showToast('Erro ao atualizar contato.', 'error');
    handleFirestoreError(err, OperationType.UPDATE, `clients/${clientId}`);
  }
}

async function submitAccessRequest(formData) {
  if (!requireAuthForMutation(false)) return;
  const user = state.user;
  try {
    await addDoc(collection(db, 'accessRequests'), {
      ownerId: user.uid,
      name: formData.name.trim(),
      email: (user.email || '').trim().toLowerCase(),
      institution: formData.institution.trim(),
      roleTitle: formData.roleTitle.trim(),
      whatsapp: formData.whatsapp.trim(),
      message: (formData.message || '').trim(),
      status: 'pendente',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    showToast('Solicitação enviada! A equipe Yuuki vai liberar seu acesso em breve.');
  } catch (err) {
    showToast('Não foi possível enviar a solicitação.', 'error');
    handleFirestoreError(err, OperationType.CREATE, 'accessRequests');
  }
}

async function approveAccessRequest(reqItem) {
  if (!requireAuthForMutation(true)) return;
  try {
    const emailLower = reqItem.email.toLowerCase();
    const alreadyExists = state.clients.some((c) => c.clientEmail?.toLowerCase() === emailLower);
    if (!alreadyExists) {
      await addDoc(collection(db, 'clients'), {
        name: reqItem.institution,
        segment: 'Escola Particular',
        clientEmail: emailLower,
        status: 'ativo',
        plan: 'Gestão de Marketing Educacional',
        monthlyReelsGoal: 8,
        contactName: reqItem.name,
        whatsapp: reqItem.whatsapp,
        instagram: '',
        logoUrl: '',
        notes: reqItem.message || `Vinculado via solicitação (${reqItem.roleTitle}).`,
        driveUrl: '',
        canvaUrl: '',
        adsReportUrl: '',
        brandGuidelines: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    await updateDoc(doc(db, 'accessRequests', reqItem.id), { status: 'aprovado', updatedAt: serverTimestamp() });
    showToast(`Acesso aprovado e cliente "${reqItem.institution}" vinculado!`);
  } catch (err) {
    showToast('Erro ao aprovar solicitação.', 'error');
    handleFirestoreError(err, OperationType.UPDATE, `accessRequests/${reqItem.id}`);
  }
}

async function declineAccessRequest(reqId) {
  if (!requireAuthForMutation(true)) return;
  try {
    await updateDoc(doc(db, 'accessRequests', reqId), { status: 'recusado', updatedAt: serverTimestamp() });
    showToast('Solicitação recusada.');
  } catch (err) {
    showToast('Erro ao atualizar solicitação.', 'error');
    handleFirestoreError(err, OperationType.UPDATE, `accessRequests/${reqId}`);
  }
}

async function cancelOwnRequest(reqId) {
  if (!requireAuthForMutation(false)) return;
  try {
    await deleteDoc(doc(db, 'accessRequests', reqId));
    showToast('Solicitação cancelada.');
  } catch (err) {
    showToast('Erro ao cancelar solicitação.', 'error');
    handleFirestoreError(err, OperationType.DELETE, `accessRequests/${reqId}`);
  }
}

// ========================
// SEPARATE PASSWORD LOGIN SCREENS (CLIENT vs ADMIN)
// ========================

function renderUnverifiedAuthView() {
  const loginLabel = displayLoginLabel(state.user?.email || '', state.user?.displayName || '');
  return `
    ${renderTopBar()}
    <main class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] py-12 px-4 flex items-center justify-center">
      <div class="max-w-lg w-full bg-white rounded-3xl border border-[#FFD7BA] shadow-sm p-7 sm:p-9 space-y-4">
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold uppercase tracking-wider">
          Ativação pendente
        </span>
        <h1 class="font-display text-2xl font-extrabold text-[#0F172A]">Seu acesso precisa ser ativado</h1>
        <p class="text-sm text-[#475569] leading-relaxed">
          O login <strong>${escapeHtml(loginLabel)}</strong> entrou com sucesso, mas ainda não foi ativado pelo painel da Yuuki. Peça ao administrador para clicar em <strong>"Definir senha"</strong> no seu perfil para liberar na hora.
        </p>
        <div class="pt-2 flex flex-wrap gap-2.5">
          <button id="btn-signout-unverified" type="button" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">
            Voltar ao login
          </button>
        </div>
      </div>
    </main>
  `;
}

function renderUnifiedLoginScreen() {
  const waHelp = `${WHATSAPP_BASE}?text=${encodeURIComponent('Olá! Preciso de ajuda para acessar o portal da Yuuki.')}`;
  const isLoggedIn = Boolean(state.user);
  const currentUserLabel = isLoggedIn
    ? state.isAdmin
      ? 'Admin'
      : displayLoginLabel(state.user.email, state.user.displayName || 'Cliente')
    : '';

  return `
    <div class="min-h-screen flex flex-col lg:flex-row bg-white">
      <div class="w-full lg:w-1/2 flex flex-col justify-between px-5 sm:px-10 lg:px-14 py-6 sm:py-8">
        <div class="flex items-center justify-between gap-2">
          <a href="${SITE_HOME}" class="inline-flex items-center gap-2 text-sm font-semibold text-[#475569] hover:text-[#FF7314] transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
            <span>Voltar para o site</span>
          </a>
        </div>

        <div class="w-full max-w-md mx-auto my-10 lg:my-auto">
          <div class="flex items-center justify-between gap-3 mb-5">
            <img src="${LOGO_URL}" alt="Logo Yuuki" class="h-10 w-auto object-contain lg:hidden" />
            <span class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold uppercase tracking-wider">
              <span class="w-1.5 h-1.5 rounded-full bg-[#FF7314]"></span>
              Portal Yuuki
            </span>
          </div>

          <h1 class="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Entre na sua área da Yuuki
          </h1>
          <p class="mt-3 text-[#475569] text-sm sm:text-base leading-relaxed">
            Informe seu <strong>login</strong> e <strong>senha</strong> para acessar seu painel. Você será direcionado automaticamente para o seu perfil.
          </p>

          ${
            isLoggedIn
              ? `<div class="mt-5 p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                   <div class="text-xs text-[#0F172A]">
                     <p class="font-extrabold text-[#C2410C]">Conectado como ${escapeHtml(currentUserLabel)}</p>
                     <p class="text-[#475569] mt-0.5">Volte ao seu painel ou entre abaixo com outro login para trocar de conta.</p>
                   </div>
                   <button type="button" data-action="go-back-dashboard"
                     class="px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer shrink-0">
                     ${state.isAdmin ? 'Ir para o Admin →' : 'Voltar ao Portal →'}
                   </button>
                 </div>`
              : ''
          }

          ${state.authError ? `<div id="login-error-box" role="alert" class="mt-5 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">${escapeHtml(state.authError)}</div>` : ''}

          <form id="form-unified-login" class="mt-6 space-y-4" novalidate>
            <div>
              <label for="input-login" class="block text-xs font-bold text-[#0F172A] mb-1.5">Login *</label>
              <input id="input-login" name="login" type="text" autocomplete="username" required maxlength="160"
                value="${escapeHtml(state.loginInput)}"
                class="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm text-[#0F172A] focus:bg-white focus:border-[#FF7314] focus:outline-none transition-colors" />
            </div>

            <div>
              <label for="input-password" class="block text-xs font-bold text-[#0F172A] mb-1.5">Senha *</label>
              <div class="relative">
                <input id="input-password" name="password" type="password" autocomplete="current-password" required minlength="6" maxlength="128"
                  class="w-full px-4 py-3 pr-20 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm text-[#0F172A] focus:bg-white focus:border-[#FF7314] focus:outline-none transition-colors" />
                <button type="button" data-toggle-pass="input-password"
                  class="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 rounded-lg text-xs font-bold text-[#475569] hover:text-[#FF7314] cursor-pointer">
                  Mostrar
                </button>
              </div>
            </div>

            <button type="submit" ${state.signingIn ? 'disabled' : ''}
              class="btn-shine w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#FF7314] hover:bg-[#E55F06] disabled:opacity-60 text-white font-bold text-base shadow-md shadow-[#FF7314]/25 hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2.5">
              ${
                state.signingIn
                  ? `<span class="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"></span><span>Entrando...</span>`
                  : `<span>Entrar na Plataforma</span>`
              }
            </button>
          </form>

          <div class="mt-7 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm">
            <span class="text-[#475569]">Esqueceu a senha ou precisa liberar acesso?</span>
            <a href="${waHelp}" target="_blank" rel="noopener noreferrer" class="font-bold text-[#FF7314] hover:text-[#E55F06]">
              Falar no WhatsApp →
            </a>
          </div>
        </div>

        <p class="text-xs text-[#64748B]">&copy; ${new Date().getFullYear()} Yuuki | Marketing Educacional &bull; CNPJ: 65.564.010/0001-03</p>
      </div>

      <div class="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-[#FFF5EE] via-white to-[#FFF5EE] border-l border-[#FFD7BA] flex-col justify-between p-12 xl:p-16">
        <div class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#FF7314] via-[#FB923C] to-[#FF7314]"></div>
        <img src="${LOGO_URL}" alt="" aria-hidden="true"
             class="pointer-events-none select-none absolute -right-12 -bottom-12 w-80 opacity-[0.06] rotate-12" />

        <div class="relative z-10 flex items-center justify-between">
          <img src="${LOGO_URL}" alt="Yuuki" class="h-10 w-auto object-contain" />
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#FFD7BA] text-xs font-bold text-[#FF7314] shadow-xs">
            <span class="w-2 h-2 rounded-full bg-[#FF7314] animate-pulse"></span>
            Portal Exclusivo
          </span>
        </div>

        <div class="relative z-10 max-w-lg my-auto">
          <h2 class="font-display text-3xl xl:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Tudo da sua escola organizado com a <span class="text-[#FF7314]">Yuuki</span>.
          </h2>
          <p class="mt-4 text-[#475569] text-base leading-relaxed">
            Acompanhe o calendário editorial com datas escolares, envie briefings em segundos, priorize ideias junto com a equipe e aprove seus Reels com 1 clique.
          </p>

          <div class="mt-8 space-y-3">
            <div class="p-4 rounded-2xl bg-white border border-[#FFD7BA]/80 shadow-xs flex items-start gap-4">
              <div class="w-10 h-10 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] flex items-center justify-center shrink-0 font-display font-extrabold">1</div>
              <div>
                <h3 class="font-display font-bold text-[#0F172A] text-sm">Calendário Editorial &amp; Datas Comemorativas</h3>
                <p class="text-xs text-[#475569] mt-0.5">Feriados, datas da educação, tarefas e prazos dos seus briefings no mês.</p>
              </div>
            </div>
            <div class="p-4 rounded-2xl bg-white border border-[#FFD7BA]/80 shadow-xs flex items-start gap-4">
              <div class="w-10 h-10 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] flex items-center justify-center shrink-0 font-display font-extrabold">2</div>
              <div>
                <h3 class="font-display font-bold text-[#0F172A] text-sm">Solicitação e Análise de Briefings</h3>
                <p class="text-xs text-[#475569] mt-0.5">Envie novas demandas de campanhas e Reels e receba o gancho estratégico da Yuuki.</p>
              </div>
            </div>
            <div class="p-4 rounded-2xl bg-white border border-[#FFD7BA]/80 shadow-xs flex items-start gap-4">
              <div class="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 font-display font-extrabold">3</div>
              <div>
                <h3 class="font-display font-bold text-[#0F172A] text-sm">Banco de Ideias &amp; Aprovações</h3>
                <p class="text-xs text-[#475569] mt-0.5">Sugira temas, vote nas prioridades e aprove suas entregas sem confusão no WhatsApp.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ========================
// TOP BAR (OPEN PREVIEW + AUTHENTICATED)
// ========================

function renderTopBar() {
  const openMode = isOpenPreviewMode();
  const u = state.user;

  if (openMode) {
    const isPreviewAdmin = state.view === 'open-admin';
    return `
      <header class="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
        <div class="bg-[#131316] text-white px-4 py-2 text-xs">
          <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-[#FF7314] animate-pulse shrink-0"></span>
              <span><strong>Modo Aberto (Prévia):</strong> navegue livremente entre <strong>Admin</strong> e <strong>Cliente</strong>. Para salvar dados reais, faça login.</span>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" data-nav-view="login:/login" class="px-3 py-1 rounded-lg bg-[#FF7314] hover:bg-[#E55F06] text-white font-bold cursor-pointer">Fazer Login</button>
            </div>
          </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <a href="${SITE_HOME}" class="shrink-0" aria-label="Yuuki — Site principal">
              <img src="${LOGO_URL}" alt="Logo Yuuki" class="h-9 sm:h-10 w-auto object-contain" />
            </a>
            <div class="inline-flex items-center p-1 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA]">
              <button type="button" data-nav-view="open-client:/portal?preview=1"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${!isPreviewAdmin ? 'bg-[#FF7314] text-white shadow-sm' : 'text-[#9A3412] hover:text-[#FF7314]'}">
                Visão Cliente
              </button>
              <button type="button" data-nav-view="open-admin:/admin?preview=1"
                class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${isPreviewAdmin ? 'bg-[#131316] text-white shadow-sm' : 'text-[#9A3412] hover:text-[#FF7314]'}">
                Visão Admin
              </button>
            </div>
            ${
              !isPreviewAdmin
                ? `<select id="select-open-client" class="hidden md:block px-3 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                     ${PREVIEW_CLIENTS.map((c) => `<option value="${c.id}" ${state.openClientId === c.id ? 'selected' : ''}>Cliente: ${escapeHtml(c.name)}</option>`).join('')}
                   </select>`
                : ''
            }
          </div>

          <div class="flex items-center gap-2">
            <a href="${SITE_HOME}" class="hidden sm:inline-flex items-center px-3 py-2 rounded-xl text-xs font-semibold text-[#475569] hover:text-[#FF7314] hover:bg-[#FFF5EE]">
              Site Principal
            </a>
          </div>
        </div>
      </header>
    `;
  }

  const initials = (u?.displayName || u?.email || 'U')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  return `
    <header class="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#E2E8F0]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        <div class="flex items-center gap-3 min-w-0">
          <a href="${SITE_HOME}" class="shrink-0" aria-label="Yuuki — Site principal">
            <img src="${LOGO_URL}" alt="Logo Yuuki" class="h-9 sm:h-11 w-auto object-contain" />
          </a>
          ${(() => {
            if (!state.isAdmin) {
              return `<span class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold">Área do Cliente</span>`;
            }
            const activeAdminClient = !state.previewClientId && state.adminSelectedClientId
              ? state.clients.find((c) => c.id === state.adminSelectedClientId)
              : null;
            return activeAdminClient
              ? `<span class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold max-w-[260px] truncate">Admin • ${escapeHtml(activeAdminClient.name)}</span>`
              : `<span class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold">Painel Admin</span>`;
          })()}
          ${
            state.isAdmin && state.previewClientId
              ? `<button id="btn-exit-preview" type="button"
                   class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FF7314] text-white text-xs font-bold hover:bg-[#E55F06] transition-colors cursor-pointer">
                   <span>← Voltar ao Admin</span>
                 </button>`
              : ''
          }
        </div>

        <div class="flex items-center gap-2.5 sm:gap-3">
          <a href="${SITE_HOME}" class="hidden md:inline-flex items-center px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[#475569] hover:text-[#FF7314] hover:bg-[#FFF5EE]">
            Site Principal
          </a>
          <div class="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            ${
              u?.photoURL
                ? `<img src="${escapeHtml(u.photoURL)}" alt="" class="w-7 h-7 rounded-full object-cover" referrerpolicy="no-referrer" />`
                : `<span class="w-7 h-7 rounded-full bg-[#FF7314] text-white text-xs font-bold flex items-center justify-center">${escapeHtml(initials)}</span>`
            }
            <div class="hidden sm:block leading-tight max-w-[180px] truncate">
              <p class="text-xs font-bold text-[#0F172A] truncate">${escapeHtml(u?.displayName || 'Usuário')}</p>
              <p class="text-[11px] text-[#475569] truncate">${escapeHtml(state.isAdmin ? 'Administrador Yuuki' : 'Portal do Cliente')}</p>
            </div>
          </div>
          <button id="btn-signout" type="button"
            class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[#0F172A] bg-white border border-slate-200 hover:border-red-200 hover:bg-red-50 hover:text-red-700 cursor-pointer">
            <span>Sair</span>
          </button>
        </div>
      </div>
    </header>
  `;
}

// ========================
// SHARED PORTAL SECTIONS
// ========================

function renderBrandKitStrip(clientRecord, isAdminEditable = false) {
  const drive = safeExternalUrl(clientRecord.driveUrl);
  const canva = safeExternalUrl(clientRecord.canvaUrl);
  const ads = safeExternalUrl(clientRecord.adsReportUrl);
  const guide = (clientRecord.brandGuidelines || '').trim();
  if (!drive && !canva && !ads && !guide) {
    if (!isAdminEditable) return '';
    return `
      <section class="bg-white rounded-2xl border border-dashed border-[#FFD7BA] px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2.5 text-xs text-[#64748B]">
          <span class="px-2.5 py-1 rounded-lg bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] font-bold">Brand Kit</span>
          <span>Adicione links do Drive, Canva, Relatório ou tom de voz deste cliente.</span>
        </div>
        <button type="button" data-action="edit-client" data-id="${escapeHtml(clientRecord.id)}"
          class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer">
          + Configurar Brand Kit
        </button>
      </section>
    `;
  }

  return `
    <section class="bg-white rounded-2xl border border-[#E2E8F0] px-5 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div class="flex items-start gap-3 min-w-0">
        <span class="px-2.5 py-1 rounded-lg bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold shrink-0">Brand Kit</span>
        <p class="text-xs sm:text-sm text-[#475569] leading-relaxed">${guide ? escapeHtml(guide) : 'Atalhos rápidos para os arquivos e relatórios da instituição.'}</p>
      </div>
      <div class="flex flex-wrap items-center gap-2 shrink-0">
        ${drive ? `<a href="${escapeHtml(drive)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314]">Pasta Drive ↗</a>` : ''}
        ${canva ? `<a href="${escapeHtml(canva)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314]">Identidade / Canva ↗</a>` : ''}
        ${ads ? `<a href="${escapeHtml(ads)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314]">Relatório de Tráfego ↗</a>` : ''}
        ${
          isAdminEditable
            ? `<button type="button" data-action="edit-client" data-id="${escapeHtml(clientRecord.id)}"
                 class="px-2.5 py-1.5 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer">
                 Editar
               </button>`
            : ''
        }
      </div>
    </section>
  `;
}

function renderBriefingsSection({ list, isAdminMode, isPreview, activeClient, allClients, scopedToClient = false }) {
  return `
    <section class="space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 class="font-display text-xl font-extrabold text-[#0F172A]">Análise de Briefings</h2>
          <p class="text-xs sm:text-sm text-[#475569] mt-0.5">
            ${
              isAdminMode
                ? 'Edite status, veredito e escreva seu parecer/gancho diretamente nos cards.'
                : 'Envie uma nova demanda de campanha, evento ou Reel para análise estratégica da equipe Yuuki.'
            }
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          ${
            isAdminMode && !scopedToClient
              ? `<select id="select-filter-client" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                   <option value="all">Todos os clientes</option>
                   ${allClients.map((c) => `<option value="${escapeHtml(c.id)}" ${state.filterClient === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
                 </select>`
              : ''
          }
          <select id="select-briefing-status" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
            <option value="all">Todos os status</option>
            ${Object.entries(BRIEFING_STATUS).map(([k, v]) => `<option value="${k}" ${state.briefingFilterStatus === k ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>
          ${
            !isPreview
              ? `<button type="button" data-action="new-briefing" data-client-id="${escapeHtml(activeClient?.id || '')}"
                   class="btn-shine px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-sm shadow-[#FF7314]/20 cursor-pointer">
                   ${isAdminMode ? '+ Novo Briefing' : '+ Solicitar Briefing'}
                 </button>`
              : ''
          }
        </div>
      </div>

      ${
        list.length === 0
          ? `<div class="bg-white rounded-3xl border border-[#E2E8F0] p-10 text-center">
               <h3 class="font-display text-lg font-bold text-[#0F172A]">Nenhum briefing nesta lista</h3>
               <p class="text-sm text-[#475569] mt-1 max-w-md mx-auto">${isAdminMode ? 'Crie um briefing para este cliente ou aguarde uma solicitação.' : 'Envie uma solicitação de análise de briefing para receber o parecer estratégico da Yuuki.'}</p>
             </div>`
          : `<div class="space-y-4">
              ${list
                .map((b) => {
                  const st = BRIEFING_STATUS[b.status] || BRIEFING_STATUS.recebido;
                  const urg = BRIEFING_URGENCY[b.urgency] || BRIEFING_URGENCY.normal;
                  const verdict = BRIEFING_VERDICT[b.agencyVerdict] || BRIEFING_VERDICT.pendente;
                  const refLink = safeExternalUrl(b.referenceUrl);
                  const canClientEdit = !isAdminMode && !isPreview && (b.status === 'recebido' || b.status === 'precisa_info');
                  const canClientDelete = !isAdminMode && !isPreview && b.status === 'recebido' && (!state.user || b.createdByUid === state.user.uid);
                  const progressPct = st.step >= 5 ? 100 : st.step === 4 ? 80 : st.step === 2 ? 50 : st.step === 1 ? 25 : 0;
                  const isBriefingDone = b.status === 'concluido';

                  if (isAdminMode) {
                    return `
                      <article class="bg-white rounded-3xl border ${isBriefingDone ? 'border-emerald-300 bg-emerald-50/30' : 'border-[#E2E8F0]'} shadow-sm p-5 space-y-4 hover:border-[#FFD7BA] transition-colors">
                        <div class="flex flex-wrap items-start justify-between gap-3">
                          <div class="space-y-1.5 min-w-0">
                            <div class="flex flex-wrap items-center gap-2">
                              ${isBriefingDone ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-600 text-white">✓ Feito</span>` : ''}
                              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${urg.cls}">${urg.label}</span>
                              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">${escapeHtml(BRIEFING_FORMATS[b.format] || b.format)}</span>
                              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FFF5EE] border border-[#FFD7BA] text-[#C2410C]">${escapeHtml(BRIEFING_OBJECTIVES[b.objective] || b.objective)}</span>
                              ${!scopedToClient ? `<span class="text-xs font-bold text-[#FF7314]">• ${escapeHtml(b.clientName)}</span>` : ''}
                            </div>
                            <h3 class="font-display text-base sm:text-lg font-extrabold text-[#0F172A]">${escapeHtml(b.title)}</h3>
                          </div>

                          <div class="flex flex-wrap items-center gap-1.5 shrink-0">
                            ${
                              !isPreview
                                ? `<button type="button" data-action="toggle-briefing-done" data-id="${escapeHtml(b.id)}"
                                     class="px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                                       isBriefingDone
                                         ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                                         : 'bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white border border-emerald-200'
                                     }">${isBriefingDone ? '✓ Feito' : '✓ Marcar feito'}</button>`
                                : ''
                            }
                            ${refLink ? `<a href="${escapeHtml(refLink)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314]">Ref ↗</a>` : ''}
                            ${!b.linkedDeliverableId && b.status !== 'arquivado' ? `<button type="button" data-action="promote-briefing" data-id="${escapeHtml(b.id)}" class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer">Virar Entrega</button>` : ''}
                            <button type="button" data-action="analyze-briefing" data-id="${escapeHtml(b.id)}" class="px-3 py-1.5 rounded-xl text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] cursor-pointer">Editar tudo</button>
                            <button type="button" data-action="delete-briefing" data-id="${escapeHtml(b.id)}" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Excluir</button>
                          </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-3.5">
                          <div>
                            <p class="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Público-alvo</p>
                            <p class="font-semibold text-[#0F172A] mt-0.5">${escapeHtml(b.targetAudience)}</p>
                          </div>
                          <div>
                            <p class="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">CTA desejado</p>
                            <p class="font-semibold text-[#0F172A] mt-0.5">${escapeHtml(b.cta || 'A definir')}</p>
                          </div>
                          <div>
                            <p class="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Data desejada</p>
                            ${
                              b.desiredDate
                                ? `<button type="button" data-action="jump-calendar-date" data-date="${escapeHtml(b.desiredDate)}"
                                     class="mt-0.5 inline-flex items-center gap-1 font-bold text-[#FF7314] hover:underline cursor-pointer">
                                     <span>${formatDateBr(b.desiredDate)}</span>
                                     <span class="text-[11px]">• Calendário →</span>
                                   </button>`
                                : `<p class="font-semibold text-[#64748B] mt-0.5">Sem data</p>`
                            }
                          </div>
                          ${
                            (b.coreMessage || '').trim()
                              ? `<div class="md:col-span-3 pt-2 border-t border-[#E2E8F0]">
                                   <p class="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Observações</p>
                                   <p class="text-[#334155] mt-0.5 leading-relaxed whitespace-pre-line">${escapeHtml(b.coreMessage)}</p>
                                 </div>`
                              : ''
                          }
                        </div>

                        <form data-form="quick-briefing-analysis" data-id="${escapeHtml(b.id)}" class="p-4 rounded-2xl bg-[#FFF5EE]/75 border border-[#FFD7BA] space-y-3">
                          <div class="flex flex-wrap items-center justify-between gap-2">
                            <span class="text-xs font-extrabold uppercase tracking-wider text-[#C2410C]">Parecer &amp; Gancho da Yuuki</span>
                            <div class="flex flex-wrap items-center gap-2">
                              <select data-action="quick-briefing-status" data-id="${escapeHtml(b.id)}" aria-label="Status do briefing"
                                class="px-2.5 py-1.5 rounded-xl bg-white border border-[#FFD7BA] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                                ${Object.entries(BRIEFING_STATUS).map(([k, v]) => `<option value="${k}" ${b.status === k ? 'selected' : ''}>Status: ${v.label}</option>`).join('')}
                              </select>
                              <select data-action="quick-briefing-verdict" data-id="${escapeHtml(b.id)}" aria-label="Veredito do briefing"
                                class="px-2.5 py-1.5 rounded-xl bg-white border border-[#FFD7BA] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                                ${Object.entries(BRIEFING_VERDICT).map(([k, v]) => `<option value="${k}" ${b.agencyVerdict === k ? 'selected' : ''}>${v.label}</option>`).join('')}
                              </select>
                            </div>
                          </div>
                          <div class="flex flex-col sm:flex-row gap-2 items-stretch sm:items-end">
                            <textarea name="agencyAnalysis" rows="2" maxlength="1200"
                              placeholder="Escreva aqui o gancho sugerido ou parecer estratégico para o cliente..."
                              class="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-[#FFD7BA] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">${escapeHtml(b.agencyAnalysis || '')}</textarea>
                            <button type="submit" class="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-xs cursor-pointer shrink-0">
                              Salvar parecer
                            </button>
                          </div>
                          ${b.linkedDeliverableId ? `<p class="text-xs font-bold text-emerald-700">✓ Já convertido em entrega na aba Entregas.</p>` : ''}
                        </form>
                      </article>
                    `;
                  }

                  return `
                    <article class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-4 hover:border-[#FFD7BA] transition-colors">
                      <div class="flex flex-wrap items-start justify-between gap-3">
                        <div class="space-y-1.5">
                          <div class="flex flex-wrap items-center gap-2">
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${st.cls}">${st.label}</span>
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold border ${urg.cls}">${urg.label}</span>
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">${escapeHtml(BRIEFING_FORMATS[b.format] || b.format)}</span>
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FFF5EE] border border-[#FFD7BA] text-[#C2410C]">${escapeHtml(BRIEFING_OBJECTIVES[b.objective] || b.objective)}</span>
                          </div>
                          <h3 class="font-display text-lg font-extrabold text-[#0F172A]">${escapeHtml(b.title)}</h3>
                        </div>

                        <div class="flex flex-wrap items-center gap-2 shrink-0">
                          ${refLink ? `<a href="${escapeHtml(refLink)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314]">Referência ↗</a>` : ''}
                          ${canClientEdit ? `<button type="button" data-action="edit-briefing" data-id="${escapeHtml(b.id)}" class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">${b.status === 'precisa_info' ? 'Complementar briefing' : 'Editar'}</button>` : ''}
                          ${canClientDelete ? `<button type="button" data-action="delete-briefing" data-id="${escapeHtml(b.id)}" class="px-3 py-1.5 rounded-xl text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Excluir</button>` : ''}
                        </div>
                      </div>

                      ${
                        b.status !== 'arquivado'
                          ? `<div class="space-y-1.5">
                               <div class="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                                 <div class="h-full rounded-full bg-gradient-to-r from-[#FF7314] to-[#FB923C]" style="width: ${progressPct}%"></div>
                               </div>
                               <div class="flex items-center justify-between text-[11px] font-semibold text-[#64748B]">
                                 <span class="${st.step >= 1 ? 'text-[#0F172A]' : ''}">1. Recebido</span>
                                 <span class="${st.step >= 2 ? 'text-[#0F172A]' : ''}">2. Em análise</span>
                                 <span class="${st.step >= 4 ? 'text-emerald-700' : ''}">3. Aprovado p/ produção</span>
                               </div>
                             </div>`
                          : ''
                      }

                      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-4">
                        <div>
                          <p class="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Público-alvo</p>
                          <p class="font-semibold text-[#0F172A] mt-0.5">${escapeHtml(b.targetAudience)}</p>
                        </div>
                        <div>
                          <p class="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">CTA desejado</p>
                          <p class="font-semibold text-[#0F172A] mt-0.5">${escapeHtml(b.cta || 'A definir na análise')}</p>
                        </div>
                        <div>
                          <p class="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Data desejada</p>
                          ${
                            b.desiredDate
                              ? `<button type="button" data-action="jump-calendar-date" data-date="${escapeHtml(b.desiredDate)}"
                                   class="mt-0.5 inline-flex items-center gap-1.5 font-bold text-[#FF7314] hover:text-[#E55F06] hover:underline cursor-pointer">
                                   <span>${formatDateBr(b.desiredDate)}</span>
                                   <span class="text-[11px]">• Ver no calendário →</span>
                                 </button>`
                              : `<p class="font-semibold text-[#0F172A] mt-0.5">Sem data definida</p>`
                          }
                        </div>
                        ${
                          (b.coreMessage || '').trim()
                            ? `<div class="md:col-span-3 pt-2 border-t border-[#E2E8F0]">
                                 <p class="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Observações</p>
                                 <p class="text-[#334155] mt-1 leading-relaxed whitespace-pre-line">${escapeHtml(b.coreMessage)}</p>
                               </div>`
                            : ''
                        }
                      </div>

                      <div class="p-4 rounded-2xl ${b.agencyAnalysis ? 'bg-[#FFF5EE] border border-[#FFD7BA]' : 'bg-slate-50 border border-dashed border-slate-200'}">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <span class="text-xs font-extrabold uppercase tracking-wider text-[#C2410C]">Parecer da Yuuki</span>
                          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${verdict.cls}">${verdict.label}</span>
                        </div>
                        ${
                          b.agencyAnalysis
                            ? `<p class="mt-2 text-xs sm:text-sm text-[#0F172A] leading-relaxed whitespace-pre-line">${escapeHtml(b.agencyAnalysis)}</p>`
                            : `<p class="mt-1.5 text-xs text-[#64748B]">Ainda sem parecer registrado.</p>`
                        }
                        ${b.linkedDeliverableId ? `<p class="mt-2 text-xs font-bold text-emerald-700">✓ Já convertido em entrega ativa na aba Entregas.</p>` : ''}
                      </div>
                    </article>
                  `;
                })
                .join('')}
             </div>`
      }
    </section>
  `;
}

function renderIdeasSection({ list, isAdminMode, isPreview, activeClient, allClients, activeCount = 0, deletedCount = 0, scopedToClient = false }) {
  const uid = state.user?.uid || '';
  const showingTrash = isAdminMode && state.ideaShowDeleted;
  const sorted = [...list].sort((a, b) => {
    if (showingTrash) {
      return toMillis(b.deletedAt || b.updatedAt) - toMillis(a.deletedAt || a.updatedAt);
    }
    if (state.ideaSort === 'votes') {
      const diff = (b.upvoteCount || 0) - (a.upvoteCount || 0);
      if (diff !== 0) return diff;
    }
    return toMillis(b.updatedAt) - toMillis(a.updatedAt);
  });

  return `
    <section class="space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 class="font-display text-xl font-extrabold text-[#0F172A]">${showingTrash ? 'Ideias Apagadas (Lixeira Admin)' : 'Banco de Ideias Colaborativo'}</h2>
          <p class="text-xs sm:text-sm text-[#475569] mt-0.5">
            ${
              showingTrash
                ? 'Tudo o que foi apagado neste perfil fica registrado aqui. Você pode restaurar ou excluir definitivamente.'
                : 'Ideias de Reels, campanhas e bastidores criadas tanto pela Yuuki quanto pelo cliente. Vote nas prioridades!'
            }
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          ${
            isAdminMode
              ? `<div class="inline-flex items-center p-1 rounded-xl bg-white border border-[#E2E8F0]">
                   <button type="button" data-action="toggle-idea-trash" data-mode="active"
                     class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${!showingTrash ? 'bg-[#FF7314] text-white' : 'text-[#475569] hover:text-[#FF7314]'}">
                     Ativas (${activeCount})
                   </button>
                   <button type="button" data-action="toggle-idea-trash" data-mode="deleted"
                     class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                       showingTrash ? 'bg-rose-600 text-white' : deletedCount > 0 ? 'text-rose-700 hover:bg-rose-50' : 'text-[#475569] hover:text-[#0F172A]'
                     }">
                     <span>Apagadas (${deletedCount})</span>
                   </button>
                 </div>`
              : ''
          }
          ${
            !isPreview && !showingTrash
              ? `<button type="button" data-action="new-idea" data-client-id="${escapeHtml(activeClient?.id || '')}"
                   class="btn-shine px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-sm shadow-[#FF7314]/20 cursor-pointer shrink-0">
                   ${isAdminMode && scopedToClient ? '+ Ideia detalhada' : '+ Nova Ideia'}
                 </button>`
              : ''
          }
        </div>
      </div>

      ${
        isAdminMode && scopedToClient && !showingTrash && activeClient
          ? `<form id="form-quick-admin-idea" data-client-id="${escapeHtml(activeClient.id)}" class="bg-white rounded-2xl border border-[#FFD7BA] p-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shadow-xs">
               <input name="title" type="text" required maxlength="140"
                 placeholder="Adicionar ideia rápida para ${escapeHtml(activeClient.name)} (ex: Reel bastidores do laboratório)..."
                 class="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
               <div class="flex items-center gap-2 shrink-0">
                 <select name="category" class="px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                   ${Object.entries(IDEA_CATEGORIES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}
                 </select>
                 <button type="submit" class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-xs cursor-pointer">
                   + Adicionar
                 </button>
               </div>
             </form>`
          : ''
      }

      <div class="flex flex-wrap items-center gap-2.5">
        ${
          isAdminMode && !scopedToClient
            ? `<select id="select-filter-client" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                 <option value="all">Todos os clientes</option>
                 ${allClients.map((c) => `<option value="${escapeHtml(c.id)}" ${state.filterClient === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
               </select>`
            : ''
        }
        ${
          !showingTrash
            ? `<select id="select-idea-status" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                 <option value="all">Todos os status</option>
                 ${Object.entries(IDEA_STATUS).map(([k, v]) => `<option value="${k}" ${state.ideaFilterStatus === k ? 'selected' : ''}>${v.label}</option>`).join('')}
               </select>`
            : ''
        }
        <select id="select-idea-author" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
          <option value="all" ${state.ideaFilterAuthor === 'all' ? 'selected' : ''}>Autor: Todos</option>
          <option value="agencia" ${state.ideaFilterAuthor === 'agencia' ? 'selected' : ''}>Sugestões da Yuuki</option>
          <option value="cliente" ${state.ideaFilterAuthor === 'cliente' ? 'selected' : ''}>Ideias do Cliente</option>
        </select>
        ${
          !showingTrash
            ? `<select id="select-idea-sort" class="px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                 <option value="votes" ${state.ideaSort === 'votes' ? 'selected' : ''}>Ordenar: Mais votadas</option>
                 <option value="recent" ${state.ideaSort === 'recent' ? 'selected' : ''}>Ordenar: Mais recentes</option>
               </select>`
            : ''
        }
      </div>

      ${
        sorted.length === 0
          ? `<div class="bg-white rounded-3xl border border-[#E2E8F0] p-10 text-center">
               <h3 class="font-display text-lg font-bold text-[#0F172A]">${showingTrash ? 'Nenhuma ideia apagada' : 'Nenhuma ideia cadastrada'}</h3>
               <p class="text-sm text-[#475569] mt-1">${showingTrash ? 'Quando um cliente ou você apagar uma ideia do banco, ela aparecerá aqui.' : 'Lance a primeira ideia para priorizar junto com a equipe!'}</p>
             </div>`
          : `<div class="space-y-3">
              ${sorted
                .map((idea) => {
                  const st = IDEA_STATUS[idea.status] || IDEA_STATUS.ideia;
                  const prio = IDEA_PRIORITY[idea.priority] || IDEA_PRIORITY.media;
                  const voted = uid && Array.isArray(idea.upvoterIds) && idea.upvoterIds.includes(uid);
                  const isAgencyIdea = idea.authorRole === 'agencia';
                  const refLink = safeExternalUrl(idea.referenceUrl);
                  const canClientEdit = !isAdminMode && !isPreview && uid && idea.authorUid === uid && idea.status === 'ideia';
                  const canClientSoftDelete = !isAdminMode && !isPreview;

                  return `
                    <article class="bg-white rounded-2xl border ${showingTrash ? 'border-rose-200 bg-rose-50/20' : 'border-[#E2E8F0] hover:border-[#FFD7BA]'} p-4 sm:p-5 flex items-start gap-4 transition-colors">
                      ${
                        !showingTrash
                          ? `<button type="button" ${isPreview ? 'disabled' : ''} data-action="upvote-idea" data-id="${escapeHtml(idea.id)}"
                               class="w-14 py-2.5 rounded-2xl border flex flex-col items-center justify-center shrink-0 transition-all ${isPreview ? 'opacity-60 cursor-default' : 'cursor-pointer'} ${
                                 voted
                                   ? 'bg-[#FFF5EE] border-[#FF7314] text-[#FF7314] shadow-sm'
                                   : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:border-[#FFD7BA] hover:text-[#FF7314]'
                               }">
                               <svg class="w-4 h-4" fill="${voted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5"/></svg>
                               <span class="font-display text-sm font-extrabold mt-0.5">${Number(idea.upvoteCount || 0)}</span>
                             </button>`
                          : `<div class="w-12 h-12 rounded-2xl bg-rose-100 border border-rose-200 text-rose-700 flex items-center justify-center shrink-0 text-sm font-extrabold">✕</div>`
                      }

                      <div class="flex-1 min-w-0 space-y-2">
                        ${
                          showingTrash
                            ? `<div class="inline-flex flex-wrap items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 text-xs font-bold">
                                 <span>Apagada por ${escapeHtml(idea.deletedByName || (idea.deletedByRole === 'cliente' ? 'Cliente' : 'Admin'))}</span>
                                 ${idea.deletedByRole ? `<span class="opacity-75">(${idea.deletedByRole === 'cliente' ? 'Cliente' : 'Agência'})</span>` : ''}
                                 ${idea.deletedAt ? `<span>• ${formatDateBr(idea.deletedAt)}</span>` : ''}
                               </div>`
                            : ''
                        }
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <div class="flex flex-wrap items-center gap-2">
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${isAgencyIdea ? 'bg-[#FFF5EE] text-[#FF7314] border-[#FFD7BA]' : 'bg-cyan-50 text-cyan-800 border-cyan-200'}">
                              ${isAgencyIdea ? 'Sugestão Yuuki' : 'Ideia do Cliente'}
                            </span>
                            ${!isAdminMode || showingTrash ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${st.cls}">${st.label}</span>` : ''}
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">${escapeHtml(IDEA_CATEGORIES[idea.category] || idea.category)}</span>
                            ${!isAdminMode || showingTrash ? `<span class="text-xs font-bold ${prio.cls}">Prioridade ${prio.label}</span>` : ''}
                            ${idea.targetMonth ? `<span class="text-xs text-[#64748B]">• Pauta: ${escapeHtml(formatMonthLabel(idea.targetMonth))}</span>` : ''}
                            ${isAdminMode && !scopedToClient ? `<span class="text-xs font-bold text-[#0F172A]">• ${escapeHtml(idea.clientName)}</span>` : ''}
                          </div>

                          <div class="flex flex-wrap items-center gap-1.5">
                            ${refLink ? `<a href="${escapeHtml(refLink)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] border border-slate-200">Ref ↗</a>` : ''}
                            ${
                              showingTrash
                                ? `<button type="button" data-action="restore-idea" data-id="${escapeHtml(idea.id)}" class="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer">Restaurar</button>
                                   <button type="button" data-action="hard-delete-idea" data-id="${escapeHtml(idea.id)}" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Excluir definitivo</button>`
                                : isAdminMode
                                  ? `<select data-action="quick-idea-status" data-id="${escapeHtml(idea.id)}" aria-label="Status da ideia" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-[#F8FAFC] border border-slate-200 text-[#0F172A]">
                                       ${Object.entries(IDEA_STATUS).map(([k, v]) => `<option value="${k}" ${idea.status === k ? 'selected' : ''}>${v.label}</option>`).join('')}
                                     </select>
                                     <select data-action="quick-idea-priority" data-id="${escapeHtml(idea.id)}" aria-label="Prioridade da ideia" class="px-2 py-1 rounded-lg text-xs font-bold bg-[#F8FAFC] border border-slate-200 text-[#0F172A]">
                                       <option value="alta" ${idea.priority === 'alta' ? 'selected' : ''}>Alta</option>
                                       <option value="media" ${(idea.priority || 'media') === 'media' ? 'selected' : ''}>Média</option>
                                       <option value="baixa" ${idea.priority === 'baixa' ? 'selected' : ''}>Baixa</option>
                                     </select>
                                     ${idea.status !== 'em_producao' && idea.status !== 'publicada' ? `<button type="button" data-action="promote-idea" data-id="${escapeHtml(idea.id)}" class="px-2.5 py-1 rounded-lg text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer">Virar Entrega</button>` : ''}
                                     <button type="button" data-action="edit-idea" data-id="${escapeHtml(idea.id)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 cursor-pointer">Editar</button>
                                     <button type="button" data-action="delete-idea" data-id="${escapeHtml(idea.id)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Apagar</button>`
                                  : `${canClientEdit ? `<button type="button" data-action="edit-idea" data-id="${escapeHtml(idea.id)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 cursor-pointer">Editar</button>` : ''}
                                     ${canClientSoftDelete ? `<button type="button" data-action="delete-idea" data-id="${escapeHtml(idea.id)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Apagar</button>` : ''}`
                            }
                          </div>
                        </div>

                        <h3 class="font-display text-base sm:text-lg font-bold ${showingTrash ? 'text-[#475569] line-through' : 'text-[#0F172A]'}">${escapeHtml(idea.title)}</h3>
                        ${idea.hook ? `<p class="text-xs sm:text-sm text-[#475569] leading-relaxed">${escapeHtml(idea.hook)}</p>` : ''}
                        ${idea.agencyNotes ? `<div class="p-3 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-xs sm:text-sm text-[#0F172A]"><span class="font-bold text-[#C2410C]">Nota da Yuuki:</span> ${escapeHtml(idea.agencyNotes)}</div>` : ''}
                        <p class="text-[11px] text-[#64748B]">Enviada por <strong>${escapeHtml(idea.authorName)}</strong></p>
                      </div>
                    </article>
                  `;
                })
                .join('')}
             </div>`
      }
    </section>
  `;
}

function renderCalendarSection({ deliverables, briefings, calendarTasks, activeClient, allClients, isAdminMode, isPreview, scopedToClient = false }) {
  const ym = state.calendarMonth;
  const [year, month] = ym.split('-').map(Number);
  const firstDayOfWeek = new Date(year, month - 1, 1).getDay(); // 0 = Dom
  const daysInMonth = new Date(year, month, 0).getDate();
  const today = todayIso();
  const selectedDate = (state.selectedCalendarDate || today).startsWith(ym)
    ? state.selectedCalendarDate
    : today.startsWith(ym)
      ? today
      : `${ym}-01`;

  const monthImportantDates = getImportantDatesForMonth(year, month);
  const holidaysByDate = {};
  monthImportantDates.forEach((h) => {
    if (!holidaysByDate[h.date]) holidaysByDate[h.date] = [];
    holidaysByDate[h.date].push(h);
  });

  // Group all dated items by YYYY-MM-DD
  const byDate = {};
  const addItem = (iso, item) => {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return;
    if (!byDate[iso]) byDate[iso] = [];
    byDate[iso].push(item);
  };

  calendarTasks.forEach((t) => {
    addItem(t.date, {
      type: 'task',
      id: t.id,
      title: t.title,
      done: Boolean(t.done),
      clientName: t.clientName,
      raw: t,
    });
  });

  briefings.forEach((b) => {
    if (b.desiredDate) {
      addItem(b.desiredDate, {
        type: 'briefing',
        id: b.id,
        title: b.title,
        done: b.status === 'concluido',
        sub: `${BRIEFING_FORMATS[b.format] || b.format} • ${(BRIEFING_STATUS[b.status] || {}).label || b.status}`,
        clientName: b.clientName,
        raw: b,
      });
    }
  });

  deliverables.forEach((d) => {
    if (d.dueDate) {
      addItem(d.dueDate, {
        type: 'deliverable',
        id: d.id,
        title: d.title,
        done: d.status === 'aprovado',
        sub: `${CATEGORY_LABELS[d.category] || d.category} • ${(DELIVERABLE_STATUS[d.status] || {}).label || d.status}`,
        clientName: d.clientName,
        raw: d,
      });
    }
  });

  const monthTaskCount = calendarTasks.filter((t) => (t.date || '').startsWith(ym)).length;
  const monthBriefingCount = briefings.filter((b) => (b.desiredDate || '').startsWith(ym)).length;
  const monthDeliverableCount = deliverables.filter((d) => (d.dueDate || '').startsWith(ym)).length;

  const cells = [];
  for (let i = 0; i < firstDayOfWeek; i += 1) {
    cells.push({ empty: true });
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const iso = `${ym}-${String(day).padStart(2, '0')}`;
    const dow = (firstDayOfWeek + day - 1) % 7;
    const dayHolidays = state.calendarShowHolidays ? holidaysByDate[iso] || [] : [];
    cells.push({
      empty: false,
      day,
      iso,
      isWeekend: dow === 0 || dow === 6,
      isToday: iso === today,
      isSelected: iso === selectedDate,
      holidays: dayHolidays,
      hasFeriado: dayHolidays.some((h) => h.kind === 'feriado'),
      hasEduDate: dayHolidays.some((h) => h.kind === 'educacao'),
      items: byDate[iso] || [],
    });
  }
  while (cells.length % 7 !== 0) {
    cells.push({ empty: true });
  }

  const selectedItems = byDate[selectedDate] || [];
  const selectedHolidays = holidaysByDate[selectedDate] || [];
  const defaultClientId = activeClient?.id || (state.filterClient !== 'all' ? state.filterClient : allClients[0]?.id || '');
  const weekdays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  const kindMeta = {
    feriado: { label: 'Feriado', pillCls: 'bg-rose-50 border-rose-200 text-rose-700', dotCls: 'bg-rose-500' },
    educacao: { label: 'Educação', pillCls: 'bg-violet-50 border-violet-200 text-violet-800', dotCls: 'bg-violet-500' },
    comemorativa: { label: 'Data especial', pillCls: 'bg-amber-50 border-amber-200 text-amber-800', dotCls: 'bg-amber-500' },
  };

  const shortMonths = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const monthsWithActivity = new Set();
  calendarTasks.forEach((t) => {
    if ((t.date || '').startsWith(`${year}-`)) monthsWithActivity.add(t.date.slice(0, 7));
  });
  briefings.forEach((b) => {
    if ((b.desiredDate || '').startsWith(`${year}-`)) monthsWithActivity.add(b.desiredDate.slice(0, 7));
  });
  deliverables.forEach((d) => {
    if ((d.dueDate || '').startsWith(`${year}-`)) monthsWithActivity.add(d.dueDate.slice(0, 7));
  });

  const [ymYear, ymMonthIdx] = ym.split('-');
  const monthOnlyName = formatMonthLabel(ym).replace(/\s+\d{4}$/, '');

  return `
    <section class="space-y-5">
      <div class="relative overflow-hidden rounded-3xl bg-white border border-[#FFD7BA] shadow-sm p-5 sm:p-6 space-y-5">
        <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF7314] via-[#FB923C] to-[#FF7314]"></div>
        <div class="absolute -top-20 left-1/2 -translate-x-1/2 w-[560px] h-48 rounded-full bg-[#FFF5EE] blur-3xl opacity-90 pointer-events-none"></div>
        <img src="${LOGO_URL}" alt="" aria-hidden="true"
             class="hidden md:block pointer-events-none select-none absolute -right-6 -top-4 w-48 opacity-[0.06] rotate-12" />

        <div class="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div class="space-y-2.5">
            <span class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[11px] font-bold uppercase tracking-wider">
              <span class="relative flex h-2 w-2 shrink-0">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF7314] opacity-70"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-[#FF7314]"></span>
              </span>
              Calendário Editorial Yuuki
            </span>

            <div class="flex flex-wrap items-center gap-2.5">
              <div class="inline-flex items-center bg-[#FFF5EE] border border-[#FFD7BA] rounded-2xl p-1 shadow-xs">
                <button type="button" data-action="cal-prev" aria-label="Mês anterior"
                  class="w-9 h-9 rounded-xl bg-white text-[#0F172A] hover:bg-[#FF7314] hover:text-white border border-[#FFD7BA]/60 shadow-xs transition-colors text-base font-extrabold flex items-center justify-center cursor-pointer shrink-0">
                  ←
                </button>
                <h2 class="w-[176px] sm:w-[196px] text-center font-display text-lg sm:text-xl font-extrabold text-[#0F172A] tracking-tight select-none shrink-0">
                  ${escapeHtml(monthOnlyName)} <span class="text-[#FF7314]">${escapeHtml(ymYear)}</span>
                </h2>
                <button type="button" data-action="cal-next" aria-label="Próximo mês"
                  class="w-9 h-9 rounded-xl bg-white text-[#0F172A] hover:bg-[#FF7314] hover:text-white border border-[#FFD7BA]/60 shadow-xs transition-colors text-base font-extrabold flex items-center justify-center cursor-pointer shrink-0">
                  →
                </button>
              </div>
              <button type="button" data-action="cal-today"
                class="h-11 px-4 rounded-2xl bg-white hover:bg-[#FFF5EE] border border-[#FFD7BA] text-xs font-bold text-[#FF7314] transition-colors cursor-pointer shadow-xs">
                Ir para Hoje
              </button>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <button type="button" data-action="toggle-cal-holidays"
              class="px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                state.calendarShowHolidays
                  ? 'bg-[#FFF5EE] text-[#FF7314] border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white'
                  : 'bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]'
              }">
              ${state.calendarShowHolidays ? '★ Feriados e datas: ON' : '☆ Feriados e datas: OFF'}
            </button>
            <button type="button" data-action="export-calendar-month" data-client-id="${escapeHtml(activeClient?.id || defaultClientId)}"
              class="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#0F172A] bg-white border border-[#FFD7BA] hover:bg-[#FFF5EE] hover:text-[#FF7314] transition-all cursor-pointer shadow-xs">
              <svg class="w-4 h-4 text-[#FF7314]" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"/></svg>
              <span>Exportar mês</span>
            </button>
            ${
              isAdminMode && !scopedToClient
                ? `<select id="select-filter-client" class="px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                     <option value="all">Todos os clientes</option>
                     ${allClients.map((c) => `<option value="${escapeHtml(c.id)}" ${state.filterClient === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
                   </select>`
                : ''
            }
            ${
              !isPreview
                ? `${
                     isAdminMode
                       ? `<button type="button" data-action="new-deliverable-for-date" data-date="${escapeHtml(selectedDate)}" data-client-id="${escapeHtml(defaultClientId)}"
                            class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer">
                            + Entrega
                          </button>`
                       : ''
                   }
                   <button type="button" data-action="new-briefing-for-date" data-date="${escapeHtml(selectedDate)}" data-client-id="${escapeHtml(defaultClientId)}"
                     class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#0F172A] bg-white border border-slate-200 hover:border-[#FFD7BA] hover:bg-[#FFF5EE] hover:text-[#FF7314] transition-colors cursor-pointer shadow-xs">
                     + Briefing
                   </button>
                   <button type="button" data-action="new-cal-task" data-date="${escapeHtml(selectedDate)}" data-client-id="${escapeHtml(defaultClientId)}"
                     class="btn-shine px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md shadow-[#FF7314]/25 cursor-pointer">
                     + Nova tarefa
                   </button>`
                : ''
            }
          </div>
        </div>

        <div class="relative z-10 grid grid-cols-6 sm:grid-cols-12 gap-1.5 p-1.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
          ${shortMonths
            .map((label, idx) => {
              const targetYm = `${year}-${String(idx + 1).padStart(2, '0')}`;
              const isActive = targetYm === ym;
              const isCurrentReal = targetYm === currentMonthStr();
              const hasActivity = monthsWithActivity.has(targetYm);
              return `
                <button type="button" data-action="cal-set-month" data-ym="${targetYm}"
                  class="relative py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex flex-col items-center justify-center ${
                    isActive
                      ? 'bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/30'
                      : isCurrentReal
                        ? 'bg-[#FFF5EE] text-[#FF7314] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white'
                        : 'bg-white text-[#475569] hover:bg-[#FFF5EE] hover:text-[#FF7314]'
                  }">
                  <span>${label}</span>
                  ${hasActivity ? `<span class="w-1.5 h-1.5 rounded-full mt-0.5 ${isActive ? 'bg-white' : 'bg-[#FF7314]'}"></span>` : ''}
                </button>
              `;
            })
            .join('')}
        </div>

        <div class="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div class="px-3.5 py-2.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] transition-colors flex items-center justify-between">
            <span class="inline-flex items-center gap-2 text-xs text-[#475569] font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-[#00B4DF]"></span>Tarefas</span>
            <strong class="font-display text-base font-extrabold text-[#0F172A]">${monthTaskCount}</strong>
          </div>
          <div class="px-3.5 py-2.5 rounded-2xl bg-[#FFF5EE]/70 border border-[#FFD7BA] flex items-center justify-between">
            <span class="inline-flex items-center gap-2 text-xs text-[#C2410C] font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-[#FF7314]"></span>Briefings</span>
            <strong class="font-display text-base font-extrabold text-[#FF7314]">${monthBriefingCount}</strong>
          </div>
          <div class="px-3.5 py-2.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] transition-colors flex items-center justify-between">
            <span class="inline-flex items-center gap-2 text-xs text-[#475569] font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>Entregas</span>
            <strong class="font-display text-base font-extrabold text-[#0F172A]">${monthDeliverableCount}</strong>
          </div>
          <div class="px-3.5 py-2.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] transition-colors flex items-center justify-between">
            <span class="inline-flex items-center gap-2 text-xs text-[#475569] font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span>Datas do mês</span>
            <strong class="font-display text-base font-extrabold text-[#FF7314]">${monthImportantDates.length}</strong>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div class="xl:col-span-8 bg-white rounded-3xl border border-[#FFD7BA]/80 overflow-hidden shadow-sm">
          <div class="grid grid-cols-7 border-b border-[#E55F06] bg-gradient-to-r from-[#FF7314] to-[#E55F06] text-white">
            ${weekdays
              .map(
                (w, idx) =>
                  `<div class="py-3 text-center text-[11px] font-extrabold uppercase tracking-wider ${idx === 0 || idx === 6 ? 'text-[#FFF5EE]/85' : 'text-white'}">${w}</div>`
              )
              .join('')}
          </div>

          <div class="grid grid-cols-7 divide-x divide-y divide-[#E2E8F0]">
            ${cells
              .map((cell) => {
                if (cell.empty) {
                  return `<div class="min-h-[60px] sm:min-h-[118px] bg-slate-50/60"></div>`;
                }
                const cellBg = cell.isSelected
                  ? 'bg-[#FFF5EE]/80 ring-2 ring-inset ring-[#FF7314]'
                  : cell.hasFeriado
                    ? 'bg-rose-50/35 hover:bg-rose-50/60'
                    : cell.hasEduDate
                      ? 'bg-violet-50/30 hover:bg-violet-50/55'
                      : cell.isWeekend
                        ? 'bg-[#FFF5EE]/25 hover:bg-[#FFF5EE]/50'
                        : 'bg-white hover:bg-[#FFF5EE]/35';

                const pillBudget = cell.holidays.length > 0 ? 2 : 3;
                const visibleItems = cell.items.slice(0, pillBudget);
                const extraCount = Math.max(0, cell.items.length - pillBudget);

                const mobileDots = [];
                cell.holidays.slice(0, 1).forEach((h) => {
                  const km = kindMeta[h.kind] || kindMeta.comemorativa;
                  mobileDots.push({ cls: km.dotCls, label: `${h.title} (${km.label})` });
                });
                cell.items.slice(0, 3).forEach((item) => {
                  const dotCls =
                    item.type === 'briefing'
                      ? item.done
                        ? 'bg-emerald-500'
                        : 'bg-[#FF7314]'
                      : item.type === 'deliverable'
                        ? 'bg-emerald-500'
                        : item.done
                          ? 'bg-emerald-500'
                          : 'bg-[#00B4DF]';
                  mobileDots.push({ cls: dotCls, label: `${item.done ? '✓ Feito: ' : ''}${item.title}` });
                });
                const mobileTotal = cell.holidays.length + cell.items.length;

                return `
                  <div data-action="select-cal-day" data-date="${cell.iso}"
                    class="group min-h-[60px] sm:min-h-[118px] p-1 sm:p-2 cursor-pointer transition-colors flex flex-col justify-between sm:block ${cellBg}">
                    <div class="flex items-center justify-center sm:justify-between gap-1 mb-1">
                      <span class="w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center ${
                        cell.isToday
                          ? 'bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/35'
                          : cell.isSelected
                            ? 'bg-[#C2410C] text-white'
                            : cell.hasFeriado
                              ? 'text-rose-700'
                              : cell.isWeekend
                                ? 'text-[#9A3412]/70'
                                : 'text-[#1E293B]'
                      }">${cell.day}</span>
                      ${
                        !isPreview
                          ? `<button type="button" data-action="new-cal-task" data-date="${cell.iso}" data-client-id="${escapeHtml(defaultClientId)}" title="Adicionar tarefa em ${formatDateBr(cell.iso)}"
                               class="hidden sm:flex opacity-0 group-hover:opacity-100 focus:opacity-100 w-5 h-5 rounded-md bg-[#FFF5EE] text-[#FF7314] hover:bg-[#FF7314] hover:text-white text-xs font-extrabold items-center justify-center transition-all cursor-pointer">+</button>`
                          : ''
                      }
                    </div>

                    <div class="sm:hidden flex items-center justify-center flex-wrap gap-1 min-h-[16px] pb-0.5">
                      ${mobileDots
                        .map(
                          (d) =>
                            `<span title="${escapeHtml(d.label)}" class="w-2 h-2 rounded-full ${d.cls} shrink-0"></span>`
                        )
                        .join('')}
                      ${mobileTotal > mobileDots.length ? `<span class="text-[9px] font-extrabold text-[#64748B] leading-none">+${mobileTotal - mobileDots.length}</span>` : ''}
                    </div>

                    <div class="hidden sm:block space-y-1">
                      ${cell.holidays
                        .slice(0, 1)
                        .map((h) => {
                          const km = kindMeta[h.kind] || kindMeta.comemorativa;
                          return `<div title="${escapeHtml(h.title)} (${km.label})"
                            class="px-1.5 py-0.5 rounded-md border ${km.pillCls} text-[10px] font-bold truncate">
                            ★ ${escapeHtml(h.shortTitle || h.title)}
                          </div>`;
                        })
                        .join('')}
                      ${visibleItems
                        .map((item) => {
                          if (item.type === 'briefing') {
                            return `<button type="button" data-action="jump-to-briefing" data-id="${escapeHtml(item.id)}" title="Briefing${item.done ? ' (Feito)' : ''}: ${escapeHtml(item.title)}"
                              class="w-full text-left px-1.5 py-0.5 rounded-md border text-[10px] sm:text-[11px] font-bold truncate block cursor-pointer ${
                                item.done
                                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-600 hover:text-white'
                                  : 'bg-[#FFF5EE] border-[#FFD7BA] text-[#C2410C] hover:bg-[#FF7314] hover:text-white'
                              }">
                              ${item.done ? '✓ ' : ''}${escapeHtml(item.title)}
                            </button>`;
                          }
                          if (item.type === 'deliverable') {
                            if (isAdminMode) {
                              return `<button type="button" data-action="edit-deliverable" data-id="${escapeHtml(item.id)}" title="Editar entrega: ${escapeHtml(item.title)}"
                                class="w-full text-left px-1.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-600 hover:text-white text-[10px] sm:text-[11px] font-bold truncate block cursor-pointer">
                                ${item.done ? '✓ ' : ''}${escapeHtml(item.title)}
                              </button>`;
                            }
                            return `<div title="Entrega: ${escapeHtml(item.title)}"
                              class="px-1.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] sm:text-[11px] font-bold truncate">
                              ${item.done ? '✓ ' : ''}${escapeHtml(item.title)}
                            </div>`;
                          }
                          return `<div title="Tarefa${item.done ? ' (Feita)' : ''}: ${escapeHtml(item.title)}"
                            class="px-1.5 py-0.5 rounded-md ${item.done ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-bold' : 'bg-cyan-50 border-cyan-200 text-cyan-900 font-semibold'} border text-[10px] sm:text-[11px] truncate">
                            ${item.done ? '✓ ' : ''}${escapeHtml(item.title)}
                          </div>`;
                        })
                        .join('')}
                      ${extraCount > 0 ? `<p class="text-[10px] font-bold text-[#64748B] px-1">+${extraCount} mais</p>` : ''}
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
          <div class="sm:hidden px-3 py-2.5 bg-[#FFF5EE]/60 border-t border-[#FFD7BA]/60 flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold text-[#64748B]">
            <span>Toque em um dia para ver os detalhes abaixo</span>
            <span class="inline-flex items-center gap-2">
              <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-[#00B4DF]"></span>Tarefa</span>
              <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-[#FF7314]"></span>Briefing</span>
              <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-emerald-500"></span>Entrega</span>
              <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-rose-500"></span>Data</span>
            </span>
          </div>
        </div>

        <aside class="xl:col-span-4 space-y-5">
          <div class="bg-white rounded-3xl border border-[#FFD7BA]/80 shadow-sm p-5 space-y-4">
            <div class="flex items-start justify-between gap-2 pb-3 border-b border-[#FFF5EE]">
              <div>
                <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#FF7314]">${selectedDate === today ? 'Hoje' : 'Dia selecionado'}</p>
                <h3 class="font-display text-base sm:text-lg font-extrabold text-[#0F172A] mt-0.5 capitalize">${escapeHtml(formatLongDateBr(selectedDate))}</h3>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[11px] font-bold text-[#C2410C] shrink-0">${selectedItems.length} ${selectedItems.length === 1 ? 'item' : 'itens'}</span>
            </div>

            ${
              selectedHolidays.length > 0
                ? `<div class="space-y-2">
                    ${selectedHolidays
                      .map((h) => {
                        const km = kindMeta[h.kind] || kindMeta.comemorativa;
                        return `
                          <div class="p-3.5 rounded-2xl border ${km.pillCls} space-y-2">
                            <div class="flex items-center justify-between gap-2">
                              <span class="text-[10px] font-extrabold uppercase tracking-wider">★ ${km.label}</span>
                            </div>
                            <p class="font-display text-sm font-extrabold text-[#0F172A]">${escapeHtml(h.title)}</p>
                            ${h.tip ? `<p class="text-xs text-[#475569] leading-relaxed">${escapeHtml(h.tip)}</p>` : ''}
                            ${
                              !isPreview
                                ? `<button type="button" data-action="new-briefing-for-date" data-date="${escapeHtml(h.date)}" data-title="${escapeHtml(`Conteúdo especial — ${h.title}`)}" data-client-id="${escapeHtml(defaultClientId)}"
                                     class="w-full py-2 px-3 rounded-xl bg-white border border-current/20 text-xs font-bold hover:bg-[#FF7314] hover:border-[#FF7314] hover:text-white transition-colors cursor-pointer">
                                     + Criar briefing para esta data
                                   </button>`
                                : ''
                            }
                          </div>
                        `;
                      })
                      .join('')}
                   </div>`
                : ''
            }

            ${
              !isPreview
                ? `<form id="form-quick-cal-task" class="space-y-2">
                     <input type="hidden" name="date" value="${escapeHtml(selectedDate)}" />
                     ${
                       isAdminMode && !scopedToClient
                         ? `<select name="clientId" required class="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                              ${allClients.map((c) => `<option value="${escapeHtml(c.id)}" ${defaultClientId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
                            </select>`
                         : `<input type="hidden" name="clientId" value="${escapeHtml(defaultClientId)}" />`
                     }
                     <div class="flex gap-2">
                       <input name="title" type="text" required maxlength="140"
                         placeholder="Adicionar tarefa (ex: Vídeo matrículas)..."
                         class="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
                       <button type="submit" class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-sm shadow-[#FF7314]/25 cursor-pointer shrink-0">
                         +
                       </button>
                     </div>
                   </form>`
                : ''
            }

            ${
              selectedItems.length === 0
                ? `<p class="text-xs text-[#64748B] py-4 text-center bg-[#F8FAFC] rounded-2xl border border-dashed border-[#E2E8F0]">Sem tarefas, briefings ou entregas neste dia.</p>`
                : `<div class="space-y-2">
                    ${selectedItems
                      .map((item) => {
                        if (item.type === 'task') {
                          const isEditingTask = !isPreview && state.editingCalTaskId === item.id;
                          if (isEditingTask) {
                            return `
                              <form data-form="inline-edit-cal-task" data-id="${escapeHtml(item.id)}" class="p-3 rounded-2xl bg-[#FFF5EE]/70 border border-[#FF7314] space-y-2">
                                <input name="title" type="text" required maxlength="140" value="${escapeHtml(item.title)}"
                                  class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-xs sm:text-sm font-semibold text-[#0F172A] focus:border-[#FF7314] focus:outline-none" />
                                <div class="flex items-center gap-2">
                                  <input name="date" type="date" required value="${escapeHtml(item.raw?.date || selectedDate)}"
                                    class="flex-1 px-2.5 py-1.5 rounded-xl bg-white border border-[#FFD7BA] text-xs font-semibold text-[#0F172A]" />
                                  <button type="submit" class="px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Salvar</button>
                                  <button type="button" data-action="cancel-edit-cal-task" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-[#475569] hover:text-[#0F172A] cursor-pointer">Cancelar</button>
                                </div>
                              </form>
                            `;
                          }
                          return `
                            <div class="p-3 rounded-2xl border transition-colors space-y-2 ${
                              item.done
                                ? 'bg-emerald-50/80 border-emerald-300'
                                : 'bg-[#F8FAFC] border-[#E2E8F0]'
                            }">
                              <div class="flex items-start justify-between gap-2.5">
                                <div class="flex items-start gap-2.5 min-w-0">
                                  <button type="button" ${isPreview ? 'disabled' : ''} data-action="toggle-cal-task" data-id="${escapeHtml(item.id)}"
                                    title="${item.done ? 'Desmarcar como feito' : 'Marcar tarefa como feita'}"
                                    class="mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 text-xs font-extrabold transition-colors ${isPreview ? 'opacity-60' : 'cursor-pointer'} ${
                                      item.done ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300 hover:border-[#FF7314]'
                                    }">${item.done ? '✓' : ''}</button>
                                  <div class="min-w-0 space-y-1">
                                    <div class="flex flex-wrap items-center gap-1.5">
                                      <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                                        item.done ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                                      }">${item.done ? '✓ Tarefa feita' : 'Pendente'}</span>
                                    </div>
                                    <p class="text-xs sm:text-sm font-bold break-words ${item.done ? 'text-emerald-950' : 'text-[#0F172A]'}">${escapeHtml(item.title)}</p>
                                    ${isAdminMode && !scopedToClient ? `<p class="text-[11px] font-semibold text-[#FF7314] truncate">${escapeHtml(item.clientName)}</p>` : ''}
                                  </div>
                                </div>
                                ${
                                  !isPreview
                                    ? `<div class="flex items-center gap-1 shrink-0">
                                         <button type="button" data-action="start-edit-cal-task" data-id="${escapeHtml(item.id)}" title="Editar tarefa" class="px-2 py-1 rounded-lg text-[11px] font-semibold text-[#475569] bg-white border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">✎</button>
                                         <button type="button" data-action="delete-cal-task" data-id="${escapeHtml(item.id)}" title="Excluir tarefa" class="px-2 py-1 rounded-lg text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">✕</button>
                                       </div>`
                                    : ''
                                }
                              </div>
                            </div>
                          `;
                        }
                        if (item.type === 'briefing') {
                          return `
                            <div class="p-3 rounded-2xl border space-y-2 transition-colors ${
                              item.done
                                ? 'bg-emerald-50/85 border-emerald-300'
                                : 'bg-[#FFF5EE]/70 border-[#FFD7BA]'
                            }">
                              <div class="flex items-center justify-between gap-2">
                                <div class="flex flex-wrap items-center gap-1.5">
                                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${item.done ? 'bg-emerald-600 text-white' : 'bg-[#FF7314] text-white'}">Briefing</span>
                                  ${
                                    item.done
                                      ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 border border-emerald-300 text-emerald-800">✓ Feito</span>`
                                      : ''
                                  }
                                </div>
                                <button type="button" data-action="jump-to-briefing" data-id="${escapeHtml(item.id)}" class="text-[11px] font-bold ${item.done ? 'text-emerald-700' : 'text-[#FF7314]'} hover:underline cursor-pointer">${isAdminMode ? 'Editar →' : 'Abrir →'}</button>
                              </div>
                              <div>
                                <p class="text-xs sm:text-sm font-bold ${item.done ? 'text-emerald-950' : 'text-[#0F172A]'}">${escapeHtml(item.title)}</p>
                                <p class="text-[11px] text-[#64748B]">${escapeHtml(item.sub)}${isAdminMode && !scopedToClient ? ` • ${escapeHtml(item.clientName)}` : ''}</p>
                              </div>
                              ${
                                isAdminMode && !isPreview
                                  ? `<div class="pt-1 border-t ${item.done ? 'border-emerald-200' : 'border-[#FFD7BA]/70'} flex items-center justify-between gap-2">
                                       <span class="text-[10px] font-semibold ${item.done ? 'text-emerald-700' : 'text-[#9A3412]'}">
                                         ${item.done ? 'Visível ao cliente como concluído' : 'Marcar como concluído p/ cliente'}
                                       </span>
                                       <button type="button" data-action="toggle-briefing-done" data-id="${escapeHtml(item.id)}"
                                         class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer shrink-0 ${
                                           item.done
                                             ? 'bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                                             : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                                         }">
                                         ${item.done ? '✓ Feito (desfazer)' : '✓ Marcar feito'}
                                       </button>
                                     </div>`
                                  : item.done
                                    ? `<div class="pt-1.5 border-t border-emerald-200 flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                                         <span>✓</span>
                                         <span>Tarefa concluída pela equipe Yuuki</span>
                                       </div>`
                                    : ''
                              }
                            </div>
                          `;
                        }
                        return `
                          <div class="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-1">
                            <div class="flex items-center justify-between gap-2">
                              <div class="flex items-center gap-1.5">
                                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white">Entrega</span>
                                ${item.done ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 border border-emerald-300 text-emerald-800">✓ Feito</span>` : ''}
                              </div>
                              ${isAdminMode ? `<button type="button" data-action="edit-deliverable" data-id="${escapeHtml(item.id)}" class="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer">Editar →</button>` : ''}
                            </div>
                            <p class="text-xs sm:text-sm font-bold text-[#0F172A]">${escapeHtml(item.title)}</p>
                            <p class="text-[11px] text-[#64748B]">${escapeHtml(item.sub)}${isAdminMode && !scopedToClient ? ` • ${escapeHtml(item.clientName)}` : ''}</p>
                          </div>
                        `;
                      })
                      .join('')}
                   </div>`
            }
          </div>

          <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <div>
                <h3 class="font-display text-sm sm:text-base font-extrabold text-[#0F172A]">Datas importantes do mês</h3>
                <p class="text-[11px] text-[#64748B]">Feriados e datas comemorativas para planejar conteúdos.</p>
              </div>
              <span class="px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-extrabold">${monthImportantDates.length}</span>
            </div>

            ${
              monthImportantDates.length === 0
                ? `<p class="text-xs text-[#64748B] py-3 text-center">Nenhuma data especial cadastrada neste mês.</p>`
                : `<div class="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                    ${monthImportantDates
                      .map((h) => {
                        const km = kindMeta[h.kind] || kindMeta.comemorativa;
                        const dayNum = h.date.slice(8, 10);
                        const isSel = h.date === selectedDate;
                        return `
                          <div data-action="select-cal-day" data-date="${h.date}"
                            class="p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
                              isSel ? 'bg-[#FFF5EE] border-[#FF7314]' : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#FFD7BA]'
                            }">
                            <div class="flex items-center gap-3 min-w-0">
                              <div class="w-9 h-9 rounded-xl bg-white border border-[#E2E8F0] flex flex-col items-center justify-center shrink-0">
                                <span class="font-display text-xs font-extrabold text-[#0F172A] leading-none">${dayNum}</span>
                                <span class="w-1.5 h-1.5 rounded-full mt-1 ${km.dotCls}"></span>
                              </div>
                              <div class="min-w-0">
                                <p class="text-xs font-bold text-[#0F172A] leading-snug">${escapeHtml(h.title)}</p>
                                <p class="text-[10px] font-semibold text-[#64748B]">${km.label}</p>
                              </div>
                            </div>
                            ${
                              !isPreview
                                ? `<button type="button" data-action="new-briefing-for-date" data-date="${escapeHtml(h.date)}" data-title="${escapeHtml(`Conteúdo — ${h.title}`)}" data-client-id="${escapeHtml(defaultClientId)}"
                                     class="px-2.5 py-1 rounded-lg text-[11px] font-bold text-[#FF7314] bg-white border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer shrink-0">
                                     + Briefing
                                   </button>`
                                : ''
                            }
                          </div>
                        `;
                      })
                      .join('')}
                   </div>`
            }
          </div>
        </aside>
      </div>
    </section>
  `;
}

// ========================
// CLIENT & ADMIN DASHBOARDS
// ========================

function renderClientDashboard(clientRecord, isAdminPreview = false) {
  const ds = getActiveDataset();
  const emailLower = (clientRecord.clientEmail || '').toLowerCase();
  const clientDeliverables = ds.deliverables.filter((d) => d.clientId === clientRecord.id || (d.clientEmail || '').toLowerCase() === emailLower);
  const allClientBriefings = ds.briefings.filter((b) => b.clientId === clientRecord.id || (b.clientEmail || '').toLowerCase() === emailLower);
  const clientBriefings = allClientBriefings.filter((b) => state.briefingFilterStatus === 'all' || b.status === state.briefingFilterStatus);
  const allClientIdeas = ds.ideas.filter((i) => !i.deleted && (i.clientId === clientRecord.id || (i.clientEmail || '').toLowerCase() === emailLower));
  const clientCalendarTasks = ds.calendarTasks.filter((t) => t.clientId === clientRecord.id || (t.clientEmail || '').toLowerCase() === emailLower);
  const clientIdeas = allClientIdeas.filter((i) => {
    const matchStatus = state.ideaFilterStatus === 'all' || i.status === state.ideaFilterStatus;
    const matchAuthor = state.ideaFilterAuthor === 'all' || i.authorRole === state.ideaFilterAuthor;
    return matchStatus && matchAuthor;
  });

  const waitingCount = clientDeliverables.filter((d) => d.status === 'aguardando_cliente').length;
  const briefingsInReview = allClientBriefings.filter((b) => b.status === 'recebido' || b.status === 'em_analise' || b.status === 'precisa_info').length;
  const badge = STATUS_BADGE[clientRecord.status] || STATUS_BADGE.ativo;
  const logo = safeLogoPath(clientRecord.logoUrl);
  const waMsg = `${WHATSAPP_BASE}?text=${encodeURIComponent(`Olá! Sou da equipe ${clientRecord.name} e estou falando pela Área do Cliente da Yuuki.`)}`;

  return `
    ${renderTopBar()}
    <main class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] py-8 sm:py-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        ${
          isOpenPreviewMode()
            ? `<div class="md:hidden">
                 <select id="select-open-client-mobile" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm font-bold text-[#0F172A]">
                   ${PREVIEW_CLIENTS.map((c) => `<option value="${c.id}" ${state.openClientId === c.id ? 'selected' : ''}>Cliente: ${escapeHtml(c.name)}</option>`).join('')}
                 </select>
               </div>`
            : ''
        }

        ${
          isAdminPreview
            ? `<div class="p-4 rounded-2xl bg-[#131316] border border-[#FF7314]/30 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="flex items-center gap-2.5 text-sm">
                  <span class="w-2 h-2 rounded-full bg-[#FF7314]"></span>
                  <span>Modo visualização: você está vendo o portal de <strong>${escapeHtml(clientRecord.name)}</strong>.</span>
                </div>
                <button data-action="exit-preview" type="button" class="px-4 py-2 rounded-xl bg-[#FF7314] text-white text-xs font-bold hover:bg-[#E55F06] cursor-pointer shrink-0">Sair da visualização</button>
              </div>`
            : ''
        }

        <section class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="flex items-center gap-4">
            ${
              logo
                ? `<div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-[#E2E8F0] p-2 flex items-center justify-center shrink-0">
                     <img src="${escapeHtml(logo)}" alt="${escapeHtml(clientRecord.name)}" class="max-h-full max-w-full object-contain" />
                   </div>`
                : `<div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] font-display text-xl font-extrabold flex items-center justify-center shrink-0">
                     ${escapeHtml(clientRecord.name.slice(0, 2).toUpperCase())}
                   </div>`
            }
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${badge.cls}">${badge.label}</span>
                <span class="text-xs font-semibold text-[#475569]">${escapeHtml(clientRecord.segment || 'Instituição')}</span>
              </div>
              <h1 class="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">${escapeHtml(clientRecord.name)}</h1>
              <p class="text-xs sm:text-sm text-[#475569]">${escapeHtml(clientRecord.plan || 'Gestão de Marketing Educacional')}</p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <div class="hidden xl:flex items-center gap-2 text-xs">
              <div class="px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"><span class="text-[#64748B]">Briefings:</span> <strong class="text-[#0F172A]">${allClientBriefings.length}</strong></div>
              <div class="px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"><span class="text-[#64748B]">Ideias:</span> <strong class="text-[#00B4DF]">${allClientIdeas.length}</strong></div>
              <div class="px-3 py-2 rounded-xl ${waitingCount > 0 ? 'bg-amber-50 border-amber-300' : 'bg-[#F8FAFC] border-[#E2E8F0]'} border"><span class="text-[#64748B]">P/ aprovar:</span> <strong class="${waitingCount > 0 ? 'text-amber-700' : 'text-[#0F172A]'}">${waitingCount}</strong></div>
              <div class="px-3 py-2 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA]"><span class="text-[#C2410C]">Meta Reels:</span> <strong class="text-[#FF7314]">${Number(clientRecord.monthlyReelsGoal || 0)}/mês</strong></div>
            </div>
            <a href="${waMsg}" target="_blank" rel="noopener noreferrer"
               class="btn-shine inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md shadow-[#FF7314]/20">
              <span>Falar com a Yuuki</span>
            </a>
          </div>
        </section>

        ${renderBrandKitStrip(clientRecord)}

        <div class="flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-3">
          <button type="button" data-client-tab="calendar"
            class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer flex items-center gap-2 transition-colors ${state.clientTab === 'calendar' ? 'bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25' : 'bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]'}">
            <span>Calendário</span>
          </button>
          <button type="button" data-client-tab="briefings"
            class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors ${state.clientTab === 'briefings' ? 'bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25' : 'bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]'}">
            Análise de Briefings (${allClientBriefings.length})
          </button>
          <button type="button" data-client-tab="ideas"
            class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors ${state.clientTab === 'ideas' ? 'bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25' : 'bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]'}">
            Banco de Ideias (${allClientIdeas.length})
          </button>
          <button type="button" data-client-tab="deliverables"
            class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer flex items-center gap-2 transition-colors ${state.clientTab === 'deliverables' ? 'bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25' : 'bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]'}">
            <span>Entregas (${clientDeliverables.length})</span>
            ${waitingCount > 0 ? `<span class="px-1.5 py-0.5 rounded-full text-[11px] font-extrabold ${state.clientTab === 'deliverables' ? 'bg-white text-[#FF7314]' : 'bg-[#FF7314] text-white'}">${waitingCount}</span>` : ''}
          </button>
        </div>

        ${
          state.clientTab === 'calendar'
            ? renderCalendarSection({ deliverables: clientDeliverables, briefings: allClientBriefings, calendarTasks: clientCalendarTasks, activeClient: clientRecord, allClients: ds.clients, isAdminMode: false, isPreview: isAdminPreview })
            : state.clientTab === 'briefings'
              ? renderBriefingsSection({ list: clientBriefings, isAdminMode: false, isPreview: isAdminPreview, activeClient: clientRecord, allClients: ds.clients })
              : state.clientTab === 'ideas'
                ? renderIdeasSection({ list: clientIdeas, isAdminMode: false, isPreview: isAdminPreview, activeClient: clientRecord, allClients: ds.clients })
                : renderClientDeliverablesAndProfile(clientRecord, clientDeliverables, isAdminPreview)
        }
      </div>
    </main>
  `;
}

function renderClientDeliverablesAndProfile(clientRecord, clientDeliverables, isAdminPreview) {
  return `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <section class="lg:col-span-2 bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-6 sm:p-8">
        <div class="flex items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
          <div>
            <h2 class="font-display text-xl font-extrabold text-[#0F172A]">Entregas &amp; Aprovações</h2>
            <p class="text-xs sm:text-sm text-[#475569] mt-0.5">Revise seus Reels, artes, campanhas e relatórios mensais.</p>
          </div>
          <span class="px-3 py-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#334155]">${clientDeliverables.length} itens</span>
        </div>
        ${
          clientDeliverables.length === 0
            ? `<div class="py-12 text-center"><h3 class="font-display font-bold text-[#0F172A]">Nenhuma entrega publicada ainda</h3></div>`
            : `<div class="mt-5 space-y-4">
                ${clientDeliverables
                  .map((item) => {
                    const st = DELIVERABLE_STATUS[item.status] || DELIVERABLE_STATUS.em_producao;
                    const cat = CATEGORY_LABELS[item.category] || 'Entrega';
                    const link = safeExternalUrl(item.previewUrl);
                    const isRevising = state.revisionTargetId === item.id;
                    return `
                      <article class="p-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/60 hover:border-[#FFD7BA]">
                        <div class="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div class="flex flex-wrap items-center gap-2">
                              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${st.cls}">${st.label}</span>
                              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white border border-[#E2E8F0] text-[#475569]">${cat}</span>
                              <span class="text-xs text-[#64748B]">Prazo: ${formatDateBr(item.dueDate)}</span>
                            </div>
                            <h3 class="mt-2 font-display text-base sm:text-lg font-bold text-[#0F172A]">${escapeHtml(item.title)}</h3>
                          </div>
                          ${link ? `<a href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-xl text-xs font-bold text-[#0F172A] bg-white border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314]">Abrir prévia ↗</a>` : ''}
                        </div>
                        ${item.description ? `<p class="mt-2.5 text-sm text-[#475569]">${escapeHtml(item.description)}</p>` : ''}
                        ${item.clientFeedback ? `<div class="mt-3 p-3 rounded-xl bg-white border border-[#FFD7BA] text-xs sm:text-sm text-[#334155]"><span class="font-bold text-[#C2410C]">Seu comentário:</span> ${escapeHtml(item.clientFeedback)}</div>` : ''}
                        ${
                          !isAdminPreview && item.status !== 'aprovado'
                            ? `<div class="mt-4 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2.5">
                                 <button type="button" data-action="client-approve" data-id="${escapeHtml(item.id)}" class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer">Aprovar entrega</button>
                                 <button type="button" data-action="toggle-revision" data-id="${escapeHtml(item.id)}" class="px-4 py-2 rounded-xl text-xs font-bold text-[#0F172A] bg-white border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">Solicitar ajuste</button>
                               </div>`
                            : ''
                        }
                        ${
                          !isAdminPreview && isRevising
                            ? `<form data-form="client-revision" data-id="${escapeHtml(item.id)}" class="mt-3 space-y-2.5">
                                 <textarea name="feedback" rows="3" required maxlength="1000" placeholder="Descreva o ajuste desejado..." class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm focus:border-[#FF7314] focus:outline-none">${escapeHtml(item.clientFeedback || '')}</textarea>
                                 <div class="flex items-center gap-2">
                                   <button type="submit" class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Enviar ajuste</button>
                                   <button type="button" data-action="cancel-revision" class="px-3 py-2 rounded-xl text-xs font-semibold text-[#475569] cursor-pointer">Cancelar</button>
                                 </div>
                               </form>`
                            : ''
                        }
                      </article>
                    `;
                  })
                  .join('')}
               </div>`
        }
      </section>

      <aside class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-6 sm:p-7 h-fit space-y-5">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Dados da Instituição</h2>
          ${!isAdminPreview ? `<button id="btn-toggle-profile" type="button" class="text-xs font-bold text-[#FF7314] cursor-pointer">${state.editingProfile ? 'Cancelar' : 'Editar'}</button>` : ''}
        </div>
        ${
          state.editingProfile && !isAdminPreview
            ? `<form id="form-client-profile" data-id="${escapeHtml(clientRecord.id)}" class="space-y-3.5">
                 <div>
                   <label class="block text-xs font-semibold text-[#475569] mb-1">Responsável</label>
                   <input name="contactName" type="text" maxlength="120" value="${escapeHtml(clientRecord.contactName || '')}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
                 </div>
                 <div>
                   <label class="block text-xs font-semibold text-[#475569] mb-1">WhatsApp</label>
                   <input name="whatsapp" type="tel" maxlength="30" value="${escapeHtml(clientRecord.whatsapp || '')}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
                 </div>
                 <div>
                   <label class="block text-xs font-semibold text-[#475569] mb-1">Instagram</label>
                   <input name="instagram" type="text" maxlength="60" value="${escapeHtml(clientRecord.instagram || '')}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
                 </div>
                 <button type="submit" class="w-full py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Salvar alterações</button>
               </form>`
            : `<dl class="space-y-3.5 text-sm">
                 <div class="pb-3 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">Login de acesso</dt><dd class="font-semibold text-[#0F172A] mt-0.5 break-all">${escapeHtml(displayLoginLabel(clientRecord.clientEmail, clientRecord.name))}</dd></div>
                 <div class="pb-3 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">Responsável</dt><dd class="font-semibold text-[#0F172A] mt-0.5">${escapeHtml(clientRecord.contactName || 'Não informado')}</dd></div>
                 <div class="pb-3 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">WhatsApp</dt><dd class="font-semibold text-[#0F172A] mt-0.5">${escapeHtml(clientRecord.whatsapp || 'Não informado')}</dd></div>
                 <div class="pb-3 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">Instagram</dt><dd class="font-semibold text-[#0F172A] mt-0.5">${escapeHtml(clientRecord.instagram || 'Não informado')}</dd></div>
                 ${clientRecord.notes ? `<div><dt class="text-xs font-semibold text-[#64748B]">Observações</dt><dd class="text-xs text-[#475569] mt-1">${escapeHtml(clientRecord.notes)}</dd></div>` : ''}
               </dl>`
        }
      </aside>
    </div>
  `;
}

function renderUnlinkedClientView() {
  const user = state.user;
  const existingReq = state.accessRequests[0] || null;
  const loginLabel = displayLoginLabel(user.email, user.displayName);
  const waDirect = `${WHATSAPP_BASE}?text=${encodeURIComponent(`Olá! Acabei de entrar na Área do Cliente da Yuuki com o login ${loginLabel} e gostaria de vincular minha instituição.`)}`;

  return `
    ${renderTopBar()}
    <main class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] py-10 sm:py-14 px-4">
      <div class="max-w-2xl mx-auto bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-6 sm:p-10">
        <span class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-bold uppercase tracking-wider">Primeiro Acesso</span>
        <h1 class="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A]">Olá, ${escapeHtml(user.displayName || 'bem-vindo')}!</h1>
        <p class="mt-2 text-sm sm:text-base text-[#475569]">O login <strong>${escapeHtml(loginLabel)}</strong> ainda não está vinculado a uma instituição no Portal Yuuki.</p>
        ${
          existingReq && existingReq.status === 'pendente'
            ? `<div class="mt-6 p-5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-3">
                 <div class="flex items-center justify-between"><span class="text-sm font-extrabold">Solicitação enviada</span><span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">Aguardando aprovação</span></div>
                 <p class="text-sm text-[#475569]">Recebemos seu pedido para <strong>${escapeHtml(existingReq.institution)}</strong>. Assim que a Yuuki aprovar, seu painel libera automaticamente.</p>
                 <div class="flex flex-wrap gap-3 pt-2">
                   <a href="${waDirect}" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#FF7314] hover:bg-[#E55F06]">Acelerar no WhatsApp</a>
                   <button type="button" data-action="cancel-request" data-id="${escapeHtml(existingReq.id)}" class="px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[#475569] hover:text-red-700 cursor-pointer">Cancelar</button>
                 </div>
               </div>`
            : `<form id="form-access-request" class="mt-7 space-y-4">
                 <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   <div><label class="block text-xs font-bold mb-1.5">Seu nome *</label><input name="name" type="text" required maxlength="120" value="${escapeHtml(user.displayName || '')}" class="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
                   <div><label class="block text-xs font-bold mb-1.5">Instituição *</label><input name="institution" type="text" required maxlength="120" placeholder="Ex: Colégio Canadá" class="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
                 </div>
                 <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   <div><label class="block text-xs font-bold mb-1.5">Cargo *</label><input name="roleTitle" type="text" required maxlength="80" placeholder="Ex: Diretor, Coordenador" class="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
                   <div><label class="block text-xs font-bold mb-1.5">WhatsApp *</label><input name="whatsapp" type="tel" required maxlength="30" placeholder="(11) 99999-9999" class="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
                 </div>
                 <div><label class="block text-xs font-bold mb-1.5">Observação</label><textarea name="message" rows="3" maxlength="600" class="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm"></textarea></div>
                 <button type="submit" class="btn-shine px-6 py-3.5 rounded-2xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Solicitar vínculo de acesso</button>
               </form>`
        }
      </div>
    </main>
  `;
}

function getClientMetrics(client, ds) {
  const emailLower = (client.clientEmail || '').toLowerCase();
  const matchClient = (x) => x.clientId === client.id || (x.clientEmail || '').toLowerCase() === emailLower;
  const briefings = ds.briefings.filter(matchClient);
  const activeIdeas = ds.ideas.filter((i) => !i.deleted && matchClient(i));
  const deletedIdeas = ds.ideas.filter((i) => Boolean(i.deleted) && matchClient(i));
  const deliverables = ds.deliverables.filter(matchClient);
  const calendarTasks = ds.calendarTasks.filter(matchClient);

  const pendingBriefings = briefings.filter((b) => b.status === 'recebido').length;
  const newClientIdeas = activeIdeas.filter((i) => i.authorRole === 'cliente' && i.status === 'ideia').length;
  const revisionDeliverables = deliverables.filter((d) => d.status === 'ajustes').length;
  const monthTasks = calendarTasks.filter((t) => (t.date || '').startsWith(state.calendarMonth)).length;
  const totalAttention = pendingBriefings + newClientIdeas + revisionDeliverables;

  return {
    briefings,
    activeIdeas,
    deletedIdeas,
    deliverables,
    calendarTasks,
    pendingBriefings,
    newClientIdeas,
    revisionDeliverables,
    monthTasks,
    totalAttention,
  };
}

function renderAdminDashboard() {
  const ds = getActiveDataset();
  const selectedClient = state.adminSelectedClientId
    ? ds.clients.find((c) => c.id === state.adminSelectedClientId) || null
    : null;

  if (selectedClient) {
    return renderAdminClientWorkspace(selectedClient, ds);
  }

  const pendingRequests = ds.accessRequests.filter((r) => r.status === 'pendente').length;
  const studioOrders = ds.studioOrders || [];
  const studioAttention = studioOrders.filter((o) => o.status === 'enviado' || o.status === 'pagamento_em_analise').length;
  const studioPaidCents = studioOrders
    .filter((o) => o.paymentStatus === 'pago')
    .reduce((sum, o) => sum + Number(o.priceCents || 0), 0);

  if (state.adminShowStudioHub) {
    return `
      ${renderTopBar()}
      <main class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] py-8 sm:py-10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <button type="button" data-action="toggle-admin-studio-hub"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] text-xs sm:text-sm font-bold text-[#0F172A] shadow-xs cursor-pointer">
              ← Voltar para Clientes Mensais (${ds.clients.length})
            </button>
          </div>
          ${renderAdminStudioHub({
            orders: studioOrders,
            billingSettings: state.billingSettings,
            filterStatus: state.studioFilterStatus,
            escapeHtml,
            formatDateBr,
          })}
        </div>
      </main>
    `;
  }

  const q = state.searchQuery.trim().toLowerCase();
  const filteredClients = ds.clients.filter(
    (c) =>
      !q ||
      (c.name || '').toLowerCase().includes(q) ||
      (c.clientEmail || '').toLowerCase().includes(q) ||
      (c.segment || '').toLowerCase().includes(q) ||
      (c.plan || '').toLowerCase().includes(q)
  );

  const totalPendingBriefings = ds.briefings.filter((b) => b.status === 'recebido').length;
  const totalNewIdeas = ds.ideas.filter((i) => !i.deleted && i.authorRole === 'cliente' && i.status === 'ideia').length;
  const totalRevisions = ds.deliverables.filter((d) => d.status === 'ajustes').length;

  return `
    ${renderTopBar()}
    <main class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] py-8 sm:py-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <section class="relative overflow-hidden rounded-3xl bg-white border border-[#FFD7BA] shadow-sm p-6 sm:p-7">
          <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF7314] via-[#FB923C] to-[#FF7314]"></div>
          <div class="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-48 rounded-full bg-[#FFF5EE] blur-3xl opacity-90 pointer-events-none"></div>
          <img src="${LOGO_URL}" alt="" aria-hidden="true"
               class="hidden md:block pointer-events-none select-none absolute -right-4 -top-2 w-44 opacity-[0.06] rotate-12" />

          <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[11px] font-bold uppercase tracking-wider">
                <span class="w-1.5 h-1.5 rounded-full bg-[#FF7314]"></span>
                Painel Admin Yuuki
              </span>
              <h1 class="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                Seus Clientes <span class="text-[#FF7314]">(${ds.clients.length})</span>
              </h1>
              <p class="text-xs sm:text-sm text-[#475569] mt-1">
                Clientes de contrato mensal abaixo. Para pedidos avulsos do site (<a href="${STUDIO_URL}" target="_blank" class="font-bold text-[#FF7314] hover:underline">/estudio</a>), abra o Estúdio de Edições.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              ${!isOpenPreviewMode() && ds.clients.length === 0 ? `<button id="btn-seed-clients" type="button" class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer">Importar 3 perfis base</button>` : ''}
              <button type="button" data-action="toggle-admin-studio-hub"
                class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border border-[#FFD7BA] bg-[#FFF5EE] text-[#C2410C] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer flex items-center gap-2 shadow-xs">
                <span>🎬 Estúdio de Edições (${studioOrders.length})</span>
                ${studioAttention > 0 ? `<span class="px-1.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#FF7314] text-white">${studioAttention}</span>` : ''}
              </button>
              <button type="button" data-action="open-studio-billing"
                class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#FFD7BA] hover:text-[#FF7314] transition-colors cursor-pointer">
                ⚙ Pix
              </button>
              <button type="button" data-action="download-admin-backup" title="Baixar cópia completa dos dados em JSON (grátis)"
                class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#FFD7BA] hover:text-[#FF7314] transition-colors cursor-pointer">
                ⬇ Backup
              </button>
              <button type="button" data-action="toggle-admin-requests"
                class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer flex items-center gap-2 ${
                  state.adminShowRequests
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : pendingRequests > 0
                      ? 'bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white'
                      : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]'
                }">
                <span>Solicitações</span>
                ${pendingRequests > 0 ? `<span class="px-1.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#FF7314] text-white">${pendingRequests}</span>` : ''}
              </button>
              <button id="btn-open-new-client" type="button"
                class="btn-shine px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md shadow-[#FF7314]/25 cursor-pointer">
                + Novo Cliente
              </button>
            </div>
          </div>

          <div class="relative z-10 mt-5 pt-4 border-t border-[#FFF5EE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <input id="input-client-search" type="search" value="${escapeHtml(state.searchQuery)}"
              placeholder="Buscar cliente por nome, segmento ou plano..."
              class="w-full sm:max-w-sm px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <span class="px-3 py-1.5 rounded-xl border font-bold ${studioPaidCents > 0 ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]'}">
                Avulsos pagos: ${escapeHtml(formatBrl(studioPaidCents))}
              </span>
              <span class="px-3 py-1.5 rounded-xl border font-bold ${totalPendingBriefings > 0 ? 'bg-[#FFF5EE] border-[#FFD7BA] text-[#C2410C]' : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]'}">
                ${totalPendingBriefings} ${totalPendingBriefings === 1 ? 'briefing p/ analisar' : 'briefings p/ analisar'}
              </span>
              <span class="px-3 py-1.5 rounded-xl border font-bold ${totalNewIdeas > 0 ? 'bg-cyan-50 border-cyan-200 text-cyan-800' : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]'}">
                ${totalNewIdeas} ${totalNewIdeas === 1 ? 'ideia nova' : 'ideias novas'}
              </span>
              <span class="px-3 py-1.5 rounded-xl border font-bold ${totalRevisions > 0 ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]'}">
                ${totalRevisions} ${totalRevisions === 1 ? 'ajuste' : 'ajustes'}
              </span>
            </div>
          </div>
        </section>

        ${
          state.adminShowRequests
            ? `<section class="space-y-3">
                 <div class="flex items-center justify-between">
                   <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Solicitações de Vínculo</h2>
                   <button type="button" data-action="toggle-admin-requests" class="text-xs font-bold text-[#FF7314] hover:underline cursor-pointer">Fechar</button>
                 </div>
                 ${renderAdminRequestsTab(ds.accessRequests)}
               </section>`
            : ''
        }

        ${
          filteredClients.length === 0
            ? `<div class="bg-white rounded-3xl border border-[#E2E8F0] p-12 text-center space-y-2">
                 <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Nenhum cliente encontrado</h2>
                 <p class="text-sm text-[#475569]">Cadastre um novo cliente ou limpe a busca acima.</p>
               </div>`
            : `<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                ${filteredClients
                  .map((c) => {
                    const st = STATUS_BADGE[c.status] || STATUS_BADGE.ativo;
                    const logo = safeLogoPath(c.logoUrl);
                    const loginLabel = displayLoginLabel(c.clientEmail, c.name);
                    const m = getClientMetrics(c, ds);

                    return `
                      <article class="group bg-white rounded-3xl border ${m.totalAttention > 0 ? 'border-[#FFD7BA]' : 'border-[#E2E8F0]'} shadow-sm hover:shadow-md hover:border-[#FF7314] transition-all p-5 sm:p-6 flex flex-col justify-between gap-5">
                        <div data-action="open-admin-client" data-id="${escapeHtml(c.id)}" class="cursor-pointer space-y-4">
                          <div class="flex items-start justify-between gap-3">
                            <div class="flex items-center gap-3.5 min-w-0">
                              ${
                                logo
                                  ? `<div class="w-14 h-14 rounded-2xl bg-white border border-[#E2E8F0] p-1.5 flex items-center justify-center shrink-0 group-hover:border-[#FFD7BA] transition-colors"><img src="${escapeHtml(logo)}" alt="" class="max-h-full max-w-full object-contain" /></div>`
                                  : `<div class="w-14 h-14 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] font-display text-lg font-extrabold flex items-center justify-center shrink-0">${escapeHtml((c.name || 'CL').slice(0, 2).toUpperCase())}</div>`
                              }
                              <div class="min-w-0">
                                <h2 class="font-display text-base sm:text-lg font-extrabold text-[#0F172A] group-hover:text-[#FF7314] transition-colors leading-snug break-words">${escapeHtml(c.name)}</h2>
                                <p class="text-xs font-semibold text-[#64748B] leading-snug">${escapeHtml(c.segment || 'Instituição')}</p>
                                <p class="text-[11px] text-[#64748B] leading-snug break-words mt-0.5">Login: <strong class="text-[#334155]">${escapeHtml(loginLabel)}</strong></p>
                              </div>
                            </div>
                            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border shrink-0 ${st.cls}">${st.label}</span>
                          </div>

                          <div class="grid grid-cols-2 gap-2 text-xs">
                            <div class="px-3 py-2 rounded-2xl border ${m.pendingBriefings > 0 ? 'bg-[#FFF5EE] border-[#FFD7BA]' : 'bg-[#F8FAFC] border-[#E2E8F0]'} flex items-center justify-between">
                              <span class="${m.pendingBriefings > 0 ? 'text-[#C2410C] font-bold' : 'text-[#475569] font-medium'}">Briefings</span>
                              <strong class="font-display text-sm font-extrabold ${m.pendingBriefings > 0 ? 'text-[#FF7314]' : 'text-[#0F172A]'}">${m.briefings.length}${m.pendingBriefings > 0 ? ` (${m.pendingBriefings})` : ''}</strong>
                            </div>
                            <div class="px-3 py-2 rounded-2xl border ${m.newClientIdeas > 0 ? 'bg-cyan-50/70 border-cyan-200' : 'bg-[#F8FAFC] border-[#E2E8F0]'} flex items-center justify-between">
                              <span class="${m.newClientIdeas > 0 ? 'text-cyan-900 font-bold' : 'text-[#475569] font-medium'}">Ideias</span>
                              <strong class="font-display text-sm font-extrabold ${m.newClientIdeas > 0 ? 'text-cyan-700' : 'text-[#0F172A]'}">${m.activeIdeas.length}</strong>
                            </div>
                            <div class="px-3 py-2 rounded-2xl border ${m.revisionDeliverables > 0 ? 'bg-amber-50 border-amber-200' : 'bg-[#F8FAFC] border-[#E2E8F0]'} flex items-center justify-between">
                              <span class="${m.revisionDeliverables > 0 ? 'text-amber-900 font-bold' : 'text-[#475569] font-medium'}">Entregas</span>
                              <strong class="font-display text-sm font-extrabold ${m.revisionDeliverables > 0 ? 'text-amber-700' : 'text-[#0F172A]'}">${m.deliverables.length}</strong>
                            </div>
                            <div class="px-3 py-2 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between">
                              <span class="text-[#475569] font-medium">Tarefas/mês</span>
                              <strong class="font-display text-sm font-extrabold text-[#0F172A]">${m.monthTasks}</strong>
                            </div>
                          </div>

                          ${
                            m.deletedIdeas.length > 0
                              ? `<p class="text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-1.5 inline-flex items-center gap-1.5">
                                   <span>${m.deletedIdeas.length} ${m.deletedIdeas.length === 1 ? 'ideia apagada' : 'ideias apagadas'} na lixeira</span>
                                 </p>`
                              : ''
                          }
                        </div>

                        <div class="pt-4 border-t border-[#E2E8F0] space-y-2.5">
                          <button type="button" data-action="open-admin-client" data-id="${escapeHtml(c.id)}"
                            class="btn-shine w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-sm shadow-[#FF7314]/20 cursor-pointer flex items-center justify-center gap-2">
                            <span>Abrir espaço do cliente</span>
                            <span>→</span>
                          </button>
                          <div class="flex flex-wrap items-center justify-between gap-1.5">
                            <div class="flex items-center gap-1.5">
                              <button type="button" data-action="set-client-password" data-id="${escapeHtml(c.id)}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">Senha</button>
                              <button type="button" data-action="edit-client" data-id="${escapeHtml(c.id)}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-[#475569] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">Editar</button>
                              <button type="button" data-action="preview-client" data-id="${escapeHtml(c.id)}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer">Ver como cliente</button>
                            </div>
                            <button type="button" data-action="delete-client" data-id="${escapeHtml(c.id)}" data-name="${escapeHtml(c.name)}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Excluir</button>
                          </div>
                        </div>
                      </article>
                    `;
                  })
                  .join('')}
               </div>`
        }
      </div>
    </main>
  `;
}

function renderAdminClientWorkspace(clientRecord, ds) {
  const m = getClientMetrics(clientRecord, ds);
  const logo = safeLogoPath(clientRecord.logoUrl);
  const loginLabel = displayLoginLabel(clientRecord.clientEmail, clientRecord.name);

  const filteredBriefings = m.briefings.filter((b) => state.briefingFilterStatus === 'all' || b.status === state.briefingFilterStatus);
  const ideaPool = state.ideaShowDeleted ? m.deletedIdeas : m.activeIdeas;
  const filteredIdeas = ideaPool.filter(
    (i) => (state.ideaFilterStatus === 'all' || i.status === state.ideaFilterStatus) && (state.ideaFilterAuthor === 'all' || i.authorRole === state.ideaFilterAuthor)
  );
  const filteredDeliverables = m.deliverables.filter((d) => state.deliverableFilterStatus === 'all' || d.status === state.deliverableFilterStatus);

  return `
    ${renderTopBar()}
    <main class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] py-6 sm:py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-[#FFD7BA]/80 px-4 py-3 shadow-xs">
          <div class="flex flex-wrap items-center gap-2 min-w-0">
            <button type="button" data-action="back-admin-clients"
              class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer shrink-0">
              ← Todos os clientes
            </button>
            <span class="hidden sm:inline text-slate-300">|</span>
            <div class="flex flex-wrap items-center gap-1.5">
              ${ds.clients
                .map((c) => {
                  const isCurrent = c.id === clientRecord.id;
                  const cm = getClientMetrics(c, ds);
                  return `
                    <button type="button" data-action="open-admin-client" data-id="${escapeHtml(c.id)}"
                      class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                        isCurrent
                          ? 'bg-[#FF7314] text-white shadow-xs shadow-[#FF7314]/30'
                          : 'bg-[#FFF5EE]/60 text-[#475569] border border-[#FFD7BA]/60 hover:bg-[#FFF5EE] hover:text-[#FF7314]'
                      }">
                      <span class="truncate max-w-[220px]">${escapeHtml(c.name)}</span>
                      ${cm.totalAttention > 0 ? `<span class="w-2 h-2 rounded-full shrink-0 ${isCurrent ? 'bg-white' : 'bg-[#FF7314]'}"></span>` : ''}
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
          <button id="btn-open-new-client" type="button"
            class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer shrink-0">
            + Novo cliente
          </button>
        </div>

        <section class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="flex items-center gap-4 min-w-0">
            ${
              logo
                ? `<div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-[#E2E8F0] p-2 flex items-center justify-center shrink-0">
                     <img src="${escapeHtml(logo)}" alt="${escapeHtml(clientRecord.name)}" class="max-h-full max-w-full object-contain" />
                   </div>`
                : `<div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] font-display text-xl font-extrabold flex items-center justify-center shrink-0">
                     ${escapeHtml((clientRecord.name || 'CL').slice(0, 2).toUpperCase())}
                   </div>`
            }
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <select data-action="quick-client-status" data-id="${escapeHtml(clientRecord.id)}" aria-label="Status do cliente"
                  class="px-2.5 py-0.5 rounded-full text-xs font-bold border bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA] focus:border-[#FF7314] focus:outline-none cursor-pointer">
                  <option value="ativo" ${clientRecord.status === 'ativo' ? 'selected' : ''}>Ativo</option>
                  <option value="onboarding" ${clientRecord.status === 'onboarding' ? 'selected' : ''}>Onboarding</option>
                  <option value="pausado" ${clientRecord.status === 'pausado' ? 'selected' : ''}>Pausado</option>
                </select>
                <span class="text-xs font-semibold text-[#475569]">${escapeHtml(clientRecord.segment || 'Instituição')}</span>
                <span class="text-xs text-[#94A3B8]">• Login: <strong class="text-[#334155]">${escapeHtml(loginLabel)}</strong></span>
              </div>
              <h1 class="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight leading-snug break-words">${escapeHtml(clientRecord.name)}</h1>
              <p class="mt-0.5 text-xs sm:text-sm text-[#475569] leading-snug">${escapeHtml(clientRecord.plan || 'Gestão de Marketing Educacional')} &bull; Meta: <strong class="text-[#FF7314]">${Number(clientRecord.monthlyReelsGoal || 0)} Reels/mês</strong></p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" data-action="edit-client" data-id="${escapeHtml(clientRecord.id)}"
              class="px-3.5 py-2 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">
              Editar dados
            </button>
            <button type="button" data-action="set-client-password" data-id="${escapeHtml(clientRecord.id)}"
              class="px-3.5 py-2 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">
              Definir senha
            </button>
            <button type="button" data-action="preview-client" data-id="${escapeHtml(clientRecord.id)}"
              class="px-3.5 py-2 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer">
              Ver como cliente
            </button>
          </div>
        </section>

        ${renderBrandKitStrip(clientRecord, true)}

        <div class="flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-3">
          ${[
            ['calendar', 'Calendário', 0],
            ['briefings', `Briefings (${m.briefings.length})`, m.pendingBriefings],
            ['ideas', `Ideias (${m.activeIdeas.length})`, m.newClientIdeas],
            ['deliverables', `Entregas (${m.deliverables.length})`, m.revisionDeliverables],
          ]
            .map(
              ([id, label, badgeCount]) => `
                <button type="button" data-admin-client-tab="${id}"
                  class="px-4 py-2 rounded-xl text-sm font-bold cursor-pointer flex items-center gap-2 transition-colors ${
                    state.adminClientTab === id
                      ? 'bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25'
                      : 'bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]'
                  }">
                  <span>${label}</span>
                  ${badgeCount > 0 ? `<span class="px-1.5 py-0.5 rounded-full text-[11px] font-extrabold ${state.adminClientTab === id ? 'bg-white text-[#FF7314]' : 'bg-[#FF7314] text-white'}">${badgeCount}</span>` : ''}
                </button>
              `
            )
            .join('')}
        </div>

        ${
          state.adminClientTab === 'calendar'
            ? renderCalendarSection({
                deliverables: m.deliverables,
                briefings: m.briefings,
                calendarTasks: m.calendarTasks,
                activeClient: clientRecord,
                allClients: ds.clients,
                isAdminMode: true,
                isPreview: false,
                scopedToClient: true,
              })
            : state.adminClientTab === 'briefings'
              ? renderBriefingsSection({
                  list: filteredBriefings,
                  isAdminMode: true,
                  isPreview: false,
                  activeClient: clientRecord,
                  allClients: ds.clients,
                  scopedToClient: true,
                })
              : state.adminClientTab === 'ideas'
                ? renderIdeasSection({
                    list: filteredIdeas,
                    isAdminMode: true,
                    isPreview: false,
                    activeClient: clientRecord,
                    allClients: ds.clients,
                    activeCount: m.activeIdeas.length,
                    deletedCount: m.deletedIdeas.length,
                    scopedToClient: true,
                  })
                : renderAdminClientDeliverablesTab(clientRecord, filteredDeliverables)
        }
      </div>
    </main>
  `;
}

function renderAdminClientDeliverablesTab(clientRecord, deliverables) {
  const loginLabel = displayLoginLabel(clientRecord.clientEmail, clientRecord.name);
  return `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <section class="lg:col-span-2 bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 sm:p-7 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
          <div>
            <h2 class="font-display text-xl font-extrabold text-[#0F172A]">Entregas &amp; Aprovações</h2>
            <p class="text-xs sm:text-sm text-[#475569] mt-0.5">Altere status ou prazo direto na lista ou publique novas entregas.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <select id="select-del-status" class="px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
              <option value="all">Todos os status</option>
              ${Object.entries(DELIVERABLE_STATUS).map(([k, v]) => `<option value="${k}" ${state.deliverableFilterStatus === k ? 'selected' : ''}>${v.label}</option>`).join('')}
            </select>
            <button type="button" data-action="new-deliverable-for-client" data-client-id="${escapeHtml(clientRecord.id)}"
              class="btn-shine px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-sm shadow-[#FF7314]/20 cursor-pointer">
              + Nova Entrega
            </button>
          </div>
        </div>

        ${
          deliverables.length === 0
            ? `<div class="py-10 text-center space-y-1.5">
                 <h3 class="font-display font-bold text-[#0F172A]">Nenhuma entrega ainda</h3>
                 <p class="text-xs text-[#64748B]">Clique em <strong>+ Nova Entrega</strong> para enviar um Reel, arte ou relatório para aprovação.</p>
               </div>`
            : `<div class="space-y-3">
                ${deliverables
                  .map((item) => {
                    const cat = CATEGORY_LABELS[item.category] || 'Entrega';
                    const link = safeExternalUrl(item.previewUrl);
                    return `
                      <article class="p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/60 hover:border-[#FFD7BA] space-y-3 transition-colors">
                        <div class="flex flex-wrap items-start justify-between gap-3">
                          <div class="min-w-0 space-y-1">
                            <div class="flex flex-wrap items-center gap-2">
                              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white border border-[#E2E8F0] text-[#475569]">${cat}</span>
                              ${link ? `<a href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-[#FF7314] hover:underline">Abrir prévia ↗</a>` : ''}
                            </div>
                            <h3 class="font-display text-base font-extrabold text-[#0F172A]">${escapeHtml(item.title)}</h3>
                            ${item.description ? `<p class="text-xs sm:text-sm text-[#475569]">${escapeHtml(item.description)}</p>` : ''}
                          </div>
                          <div class="flex items-center gap-1.5 shrink-0">
                            <button type="button" data-action="edit-deliverable" data-id="${escapeHtml(item.id)}" class="px-3 py-1.5 rounded-xl text-xs font-semibold text-[#0F172A] bg-white border border-slate-200 hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">Editar</button>
                            <button type="button" data-action="delete-deliverable" data-id="${escapeHtml(item.id)}" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Excluir</button>
                          </div>
                        </div>

                        <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E2E8F0]">
                          <select data-action="quick-del-status" data-id="${escapeHtml(item.id)}" aria-label="Status da entrega"
                            class="px-3 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none">
                            ${Object.entries(DELIVERABLE_STATUS).map(([k, v]) => `<option value="${k}" ${item.status === k ? 'selected' : ''}>${v.label}</option>`).join('')}
                          </select>
                          <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
                            <span>Prazo:</span>
                            <input type="date" data-action="quick-del-date" data-id="${escapeHtml(item.id)}" value="${escapeHtml(item.dueDate || '')}"
                              class="px-2.5 py-1 rounded-xl bg-white border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] focus:border-[#FF7314] focus:outline-none" />
                          </label>
                        </div>

                        ${
                          item.clientFeedback
                            ? `<div class="p-3 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-xs sm:text-sm text-[#334155]">
                                 <span class="font-bold text-[#C2410C]">Feedback do cliente:</span> ${escapeHtml(item.clientFeedback)}
                               </div>`
                            : ''
                        }
                      </article>
                    `;
                  })
                  .join('')}
               </div>`
        }
      </section>

      <aside class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-6 h-fit space-y-5">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Dados &amp; Acesso</h2>
          <button type="button" data-action="edit-client" data-id="${escapeHtml(clientRecord.id)}" class="text-xs font-bold text-[#FF7314] hover:underline cursor-pointer">Editar</button>
        </div>
        <dl class="space-y-3 text-sm">
          <div class="pb-2.5 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">Login (/login)</dt><dd class="font-bold text-[#0F172A] mt-0.5 break-all">${escapeHtml(loginLabel)}</dd></div>
          <div class="pb-2.5 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">Responsável</dt><dd class="font-semibold text-[#0F172A] mt-0.5">${escapeHtml(clientRecord.contactName || 'Não informado')}</dd></div>
          <div class="pb-2.5 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">WhatsApp</dt><dd class="font-semibold text-[#0F172A] mt-0.5">${escapeHtml(clientRecord.whatsapp || 'Não informado')}</dd></div>
          <div class="pb-2.5 border-b border-[#E2E8F0]"><dt class="text-xs font-semibold text-[#64748B]">Instagram</dt><dd class="font-semibold text-[#0F172A] mt-0.5">${escapeHtml(clientRecord.instagram || 'Não informado')}</dd></div>
          ${clientRecord.notes ? `<div><dt class="text-xs font-semibold text-[#64748B]">Observações</dt><dd class="text-xs text-[#475569] mt-1 leading-relaxed">${escapeHtml(clientRecord.notes)}</dd></div>` : ''}
        </dl>
        <div class="pt-2 flex flex-col gap-2">
          <button type="button" data-action="set-client-password" data-id="${escapeHtml(clientRecord.id)}" class="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Definir / trocar senha</button>
          <button type="button" data-action="delete-client" data-id="${escapeHtml(clientRecord.id)}" data-name="${escapeHtml(clientRecord.name)}" class="w-full py-2 rounded-xl text-xs font-semibold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer">Excluir cliente</button>
        </div>
      </aside>
    </div>
  `;
}

function renderAdminRequestsTab(requests) {
  if (requests.length === 0) {
    return `
      <div class="bg-white rounded-3xl border border-[#E2E8F0] p-10 text-center">
        <h3 class="font-display text-lg font-bold text-[#0F172A]">Nenhuma solicitação de acesso</h3>
        <p class="text-sm text-[#475569] mt-1">Quando um novo cliente entrar em <strong>/login</strong> e pedir vínculo, aparecerá aqui em tempo real.</p>
      </div>
    `;
  }
  return `
    <div class="space-y-3">
      ${requests
        .map((req) => {
          const st = REQUEST_STATUS[req.status] || REQUEST_STATUS.pendente;
          return `
            <article class="bg-white rounded-2xl border border-[#E2E8F0] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-bold border ${st.cls}">${st.label}</span>
                  <h3 class="font-display font-bold text-[#0F172A]">${escapeHtml(req.institution)}</h3>
                  <span class="text-xs text-[#64748B]">• ${escapeHtml(req.roleTitle)}</span>
                </div>
                <p class="text-xs sm:text-sm text-[#475569]"><strong>${escapeHtml(req.name)}</strong> &bull; ${escapeHtml(req.email)} &bull; WhatsApp: ${escapeHtml(req.whatsapp)}</p>
                ${req.message ? `<p class="text-xs text-[#64748B] pt-1">"${escapeHtml(req.message)}"</p>` : ''}
              </div>
              ${
                req.status === 'pendente'
                  ? `<div class="flex items-center gap-2 shrink-0">
                       <button type="button" data-action="approve-request" data-id="${escapeHtml(req.id)}" class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer">Aprovar e vincular</button>
                       <button type="button" data-action="decline-request" data-id="${escapeHtml(req.id)}" class="px-3.5 py-2 rounded-xl text-xs font-semibold text-red-700 bg-red-50 border border-red-200 cursor-pointer">Recusar</button>
                     </div>`
                  : ''
              }
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}

// ========================
// MODALS
// ========================

function closeModal() {
  const root = document.getElementById('modal-root');
  if (root) root.innerHTML = '';
  document.body.style.overflow = '';
}

function openSetPasswordModal(client) {
  if (!requireAuthForMutation(true)) return;
  const root = document.getElementById('modal-root');
  if (!root || !client) return;
  const loginLabel = displayLoginLabel(client.clientEmail, client.name);
  root.innerHTML = `
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-md p-6 sm:p-8 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Definir Senha de Acesso</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">✕</button>
        </div>
        <form id="modal-set-password-form" class="mt-5 space-y-4">
          <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs space-y-1">
            <p><strong>Cliente:</strong> ${escapeHtml(client.name)}</p>
            <p><strong>Login na tela /login:</strong> ${escapeHtml(loginLabel)}</p>
            <p class="text-[#64748B] break-all"><strong>ID interno Auth:</strong> ${escapeHtml(client.clientEmail)}</p>
          </div>
          <div>
            <label class="block text-xs font-bold text-[#0F172A] mb-1">Nova senha (mín. 6 caracteres) *</label>
            <input name="password" type="text" required minlength="6" maxlength="128" placeholder="Digite uma senha com 6+ caracteres"
              class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
          </div>
          <p class="text-[11px] text-[#64748B]">A senha é gravada diretamente no Firebase Authentication (nunca em texto puro no banco). Lembre-se de ter ativado <strong>Email/Password</strong> no Firebase Console.</p>
          <div class="pt-2 flex items-center justify-end gap-2.5">
            <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
            <button type="submit" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Salvar Senha</button>
          </div>
        </form>
      </div>
    </div>
  `;
  root.querySelector('[data-modal-backdrop]')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget || e.target.closest('[data-close-modal]')) closeModal();
  });
  root.querySelector('#modal-set-password-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const pwd = String(new FormData(e.currentTarget).get('password') || '');
    try {
      await provisionClientAuthPassword(client.clientEmail, pwd, client.name);
      showToast(`Senha definida para "${loginLabel}"!`);
      closeModal();
    } catch (err) {
      showToast(err.message || 'Erro ao definir senha.', 'error');
    }
  });
}

function openClientModal(client = null, prefill = null) {
  if (!requireAuthForMutation(true)) return;
  const root = document.getElementById('modal-root');
  if (!root) return;
  const isEdit = Boolean(client);
  const src = client || prefill || {};
  root.innerHTML = `
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-2xl p-6 sm:p-8 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-xl font-extrabold text-[#0F172A]">${isEdit ? 'Editar Cliente &amp; Brand Kit' : prefill ? 'Converter Freelance em Cliente Mensal' : 'Cadastrar Novo Cliente'}</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">✕</button>
        </div>
        <form id="modal-client-form" class="mt-5 space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Nome da instituição *</label><input name="name" type="text" required maxlength="120" value="${escapeHtml(src.name || '')}" placeholder="Ex: Colégio Canadá" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Segmento *</label><select name="segment" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${['Escola Particular', 'Pré-Vestibular', 'Sistema de Ensino', 'Professor Independente', 'Faculdade / Curso', 'Empresa / Negócio'].map((s) => `<option value="${s}" ${src.segment === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Login (Nome da Escola ou Professor) *</label><input name="clientEmail" type="text" required maxlength="160" value="${escapeHtml(client ? displayLoginLabel(client.clientEmail, client.name) : src.name || '')}" placeholder="Ex: Colégio Canadá" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Definir / alterar senha (opcional, mín. 6)</label><input name="clientPassword" type="text" minlength="6" maxlength="128" placeholder="Deixe vazio p/ manter atual" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div><label class="block text-xs font-bold mb-1">Status *</label><select name="status" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm"><option value="ativo" ${src.status === 'ativo' ? 'selected' : ''}>Ativo</option><option value="onboarding" ${src.status === 'onboarding' ? 'selected' : ''}>Onboarding</option><option value="pausado" ${src.status === 'pausado' ? 'selected' : ''}>Pausado</option></select></div>
            <div><label class="block text-xs font-bold mb-1">Plano / Escopo</label><input name="plan" type="text" maxlength="80" value="${escapeHtml(src.plan || 'Gestão Completa + Reels')}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Meta Reels/mês</label><input name="monthlyReelsGoal" type="number" min="0" max="100" value="${Number(src.monthlyReelsGoal ?? 8)}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div><label class="block text-xs font-bold mb-1">Responsável</label><input name="contactName" type="text" maxlength="120" value="${escapeHtml(src.contactName || '')}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">WhatsApp</label><input name="whatsapp" type="tel" maxlength="30" value="${escapeHtml(src.whatsapp || '')}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Instagram</label><input name="instagram" type="text" maxlength="60" value="${escapeHtml(src.instagram || '')}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div class="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <p class="text-xs font-extrabold uppercase tracking-wider text-[#FF7314]">Brand Kit &amp; Atalhos (opcional)</p>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div><label class="block text-[11px] font-bold mb-1">Pasta Drive</label><input name="driveUrl" type="url" maxlength="500" value="${escapeHtml(client?.driveUrl || '')}" class="w-full px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs" /></div>
              <div><label class="block text-[11px] font-bold mb-1">Canva / Identidade</label><input name="canvaUrl" type="url" maxlength="500" value="${escapeHtml(client?.canvaUrl || '')}" class="w-full px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs" /></div>
              <div><label class="block text-[11px] font-bold mb-1">Relatório Ads</label><input name="adsReportUrl" type="url" maxlength="500" value="${escapeHtml(client?.adsReportUrl || '')}" class="w-full px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs" /></div>
            </div>
            <div><label class="block text-[11px] font-bold mb-1">Diretrizes de tom de voz</label><input name="brandGuidelines" type="text" maxlength="400" value="${escapeHtml(client?.brandGuidelines || '')}" class="w-full px-3 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs" /></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Logo (/logo-... ou https://)</label><input name="logoUrl" type="text" maxlength="300" value="${escapeHtml(client?.logoUrl || '')}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Observações</label><input name="notes" type="text" maxlength="1000" value="${escapeHtml(src.notes || '')}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div class="pt-3 flex items-center justify-end gap-2.5">
            <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
            <button type="submit" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">${isEdit ? 'Salvar alterações' : 'Cadastrar cliente'}</button>
          </div>
        </form>
      </div>
    </div>
  `;
  root.querySelector('[data-modal-backdrop]')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget || e.target.closest('[data-close-modal]')) closeModal();
  });
  root.querySelector('#modal-client-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    await saveClientForm(Object.fromEntries(new FormData(e.currentTarget).entries()), client?.id || null);
  });
}

function openDeliverableModal(item = null, fixedClientId = '', prefillDate = '') {
  if (!requireAuthForMutation(true)) return;
  if (state.clients.length === 0) {
    showToast('Cadastre ao menos um cliente primeiro.', 'info');
    return;
  }
  const root = document.getElementById('modal-root');
  if (!root) return;
  const isEdit = Boolean(item);
  const selectedClientId = item?.clientId || fixedClientId || state.adminSelectedClientId || state.clients[0].id;
  const initialDueDate = item?.dueDate || prefillDate || '';
  root.innerHTML = `
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-xl p-6 sm:p-8 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-xl font-extrabold">${isEdit ? 'Editar Entrega' : 'Nova Entrega'}</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">✕</button>
        </div>
        <form id="modal-deliverable-form" class="mt-5 space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Cliente *</label><select name="clientId" required class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${state.clients.map((c) => `<option value="${escapeHtml(c.id)}" ${selectedClientId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}</select></div>
            <div><label class="block text-xs font-bold mb-1">Categoria *</label><select name="category" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(CATEGORY_LABELS).map(([k, v]) => `<option value="${k}" ${item?.category === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
          </div>
          <div><label class="block text-xs font-bold mb-1">Título *</label><input name="title" type="text" required maxlength="140" value="${escapeHtml(item?.title || '')}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Status *</label><select name="status" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(DELIVERABLE_STATUS).map(([k, v]) => `<option value="${k}" ${(item?.status || 'aguardando_cliente') === k ? 'selected' : ''}>${v.label}</option>`).join('')}</select></div>
            <div><label class="block text-xs font-bold mb-1">Prazo</label><input name="dueDate" type="date" value="${escapeHtml(initialDueDate)}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div><label class="block text-xs font-bold mb-1">Link da prévia (https://)</label><input name="previewUrl" type="url" maxlength="500" value="${escapeHtml(item?.previewUrl || '')}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          <div><label class="block text-xs font-bold mb-1">Resumo</label><textarea name="description" rows="3" maxlength="1000" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${escapeHtml(item?.description || '')}</textarea></div>
          <input type="hidden" name="clientFeedback" value="${escapeHtml(item?.clientFeedback || '')}" />
          <div class="pt-3 flex items-center justify-end gap-2.5">
            <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
            <button type="submit" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">${isEdit ? 'Salvar' : 'Publicar'}</button>
          </div>
        </form>
      </div>
    </div>
  `;
  root.querySelector('[data-modal-backdrop]')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget || e.target.closest('[data-close-modal]')) closeModal();
  });
  root.querySelector('#modal-deliverable-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    await saveDeliverableForm(Object.fromEntries(new FormData(e.currentTarget).entries()), item?.id || null);
  });
}

function openBriefingModal(existingItem = null, fixedClientId = '', prefill = {}) {
  if (!requireAuthForMutation(state.view === 'open-admin' || state.isAdmin)) return;
  if (state.clients.length === 0) {
    showToast('Cadastre ao menos um cliente primeiro.', 'info');
    return;
  }
  const root = document.getElementById('modal-root');
  if (!root) return;
  const isEdit = Boolean(existingItem);
  const selectedClientId = existingItem?.clientId || fixedClientId || state.adminSelectedClientId || (state.filterClient !== 'all' ? state.filterClient : state.clients[0].id);
  const initialTitle = existingItem?.title || prefill.title || '';
  const initialDate = existingItem?.desiredDate || prefill.desiredDate || '';

  root.innerHTML = `
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-2xl p-6 sm:p-8 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-xl font-extrabold">${state.isAdmin && isEdit ? 'Analisar / Editar Briefing' : isEdit ? 'Complementar Briefing' : 'Solicitar Análise de Briefing'}</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">✕</button>
        </div>
        <form id="modal-briefing-form" class="mt-5 space-y-4">
          ${state.isAdmin ? `<div><label class="block text-xs font-bold mb-1">Cliente *</label><select name="clientId" required class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${state.clients.map((c) => `<option value="${escapeHtml(c.id)}" ${selectedClientId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}</select></div>` : `<input type="hidden" name="clientId" value="${escapeHtml(selectedClientId)}" />`}
          <div><label class="block text-xs font-bold mb-1">Título do briefing *</label><input name="title" type="text" required maxlength="140" value="${escapeHtml(initialTitle)}" placeholder="Ex: Reel campanha de matrículas 2027" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div><label class="block text-xs font-bold mb-1">Objetivo *</label><select name="objective" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(BRIEFING_OBJECTIVES).map(([k, v]) => `<option value="${k}" ${existingItem?.objective === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
            <div><label class="block text-xs font-bold mb-1">Formato *</label><select name="format" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(BRIEFING_FORMATS).map(([k, v]) => `<option value="${k}" ${existingItem?.format === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
            <div><label class="block text-xs font-bold mb-1">Urgência *</label><select name="urgency" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(BRIEFING_URGENCY).map(([k, v]) => `<option value="${k}" ${(existingItem?.urgency || 'normal') === k ? 'selected' : ''}>${v.label}</option>`).join('')}</select></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Público-alvo *</label><input name="targetAudience" type="text" required maxlength="160" value="${escapeHtml(existingItem?.targetAudience || '')}" placeholder="Ex: Pais de alunos do Ensino Médio" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">CTA desejado (opcional)</label><input name="cta" type="text" maxlength="160" value="${escapeHtml(existingItem?.cta || '')}" placeholder="Ex: Agendar visita pelo WhatsApp" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label class="block text-xs font-bold mb-1">Link de referência (opcional)</label><input name="referenceUrl" type="url" maxlength="500" value="${escapeHtml(existingItem?.referenceUrl || '')}" placeholder="https://..." class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
            <div><label class="block text-xs font-bold mb-1">Data desejada (aparece no calendário)</label><input name="desiredDate" type="date" value="${escapeHtml(initialDate)}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          ${
            state.isAdmin
              ? `<div class="p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-3">
                   <p class="text-xs font-extrabold uppercase tracking-wider text-[#C2410C]">Parecer &amp; Gancho da Yuuki</p>
                   <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                     <div><label class="block text-[11px] font-bold mb-1">Status</label><select name="status" class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-xs font-bold">${Object.entries(BRIEFING_STATUS).map(([k, v]) => `<option value="${k}" ${(existingItem?.status || 'em_analise') === k ? 'selected' : ''}>${v.label}</option>`).join('')}</select></div>
                     <div><label class="block text-[11px] font-bold mb-1">Veredito</label><select name="agencyVerdict" class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-xs font-bold">${Object.entries(BRIEFING_VERDICT).map(([k, v]) => `<option value="${k}" ${(existingItem?.agencyVerdict || 'viavel') === k ? 'selected' : ''}>${v.label}</option>`).join('')}</select></div>
                   </div>
                   <div><label class="block text-[11px] font-bold mb-1">Parecer / Gancho sugerido</label><textarea name="agencyAnalysis" rows="3" maxlength="1200" class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-sm">${escapeHtml(existingItem?.agencyAnalysis || '')}</textarea></div>
                 </div>`
              : ''
          }
          <div class="pt-3 flex items-center justify-end gap-2.5">
            <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
            <button type="submit" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Salvar</button>
          </div>
        </form>
      </div>
    </div>
  `;
  root.querySelector('[data-modal-backdrop]')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget || e.target.closest('[data-close-modal]')) closeModal();
  });
  root.querySelector('#modal-briefing-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const clientRecord = state.clients.find((c) => c.id === data.clientId);
    await saveBriefingForm(data, clientRecord, existingItem);
  });
}

function openCalendarTaskModal(prefillDate = '', fixedClientId = '') {
  if (!requireAuthForMutation(state.view === 'open-admin' || state.isAdmin)) return;
  if (state.clients.length === 0) {
    showToast('Cadastre ao menos um cliente primeiro.', 'info');
    return;
  }
  const root = document.getElementById('modal-root');
  if (!root) return;
  const selectedClientId = fixedClientId || state.adminSelectedClientId || (state.filterClient !== 'all' ? state.filterClient : state.clients[0].id);
  const dateVal = prefillDate || state.selectedCalendarDate || todayIso();

  root.innerHTML = `
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-md p-6 sm:p-7 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Nova tarefa no calendário</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">✕</button>
        </div>
        <form id="modal-cal-task-form" class="mt-5 space-y-4">
          ${state.isAdmin ? `<div><label class="block text-xs font-bold mb-1">Cliente *</label><select name="clientId" required class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${state.clients.map((c) => `<option value="${escapeHtml(c.id)}" ${selectedClientId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}</select></div>` : `<input type="hidden" name="clientId" value="${escapeHtml(selectedClientId)}" />`}
          <div>
            <label class="block text-xs font-bold mb-1">O que vai acontecer nesse dia? *</label>
            <input name="title" type="text" required maxlength="140" autofocus placeholder="Ex: Vídeo sobre feira de ciências" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
          </div>
          <div>
            <label class="block text-xs font-bold mb-1">Data *</label>
            <input name="date" type="date" required value="${escapeHtml(dateVal)}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
          </div>
          <div class="pt-2 flex items-center justify-end gap-2.5">
            <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
            <button type="submit" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Adicionar</button>
          </div>
        </form>
      </div>
    </div>
  `;
  root.querySelector('[data-modal-backdrop]')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget || e.target.closest('[data-close-modal]')) closeModal();
  });
  root.querySelector('#modal-cal-task-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const clientRecord = state.clients.find((c) => c.id === data.clientId);
    await saveCalendarTask(data, clientRecord);
    closeModal();
  });
}

function triggerFileDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function buildCalendarMonthExportData(clientId = '', includeHolidays = true) {
  const ds = getActiveDataset();
  const ym = state.calendarMonth;
  const [year, month] = ym.split('-').map(Number);
  const monthLabel = formatMonthLabel(ym);
  const daysInMonth = new Date(year, month, 0).getDate();
  const firstDayOfWeek = new Date(year, month - 1, 1).getDay();
  const weekdaysShort = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const weekdaysFull = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];

  const targetClient =
    (clientId ? ds.clients.find((c) => c.id === clientId) : null) ||
    (state.adminSelectedClientId ? ds.clients.find((c) => c.id === state.adminSelectedClientId) : null) ||
    (state.previewClientId ? ds.clients.find((c) => c.id === state.previewClientId) : null) ||
    (isOpenPreviewMode() && state.view === 'open-client'
      ? ds.clients.find((c) => c.id === state.openClientId) || ds.clients[0]
      : null) ||
    (!state.isAdmin ? ds.clients[0] : null) ||
    null;

  const filterByClient = (items) => {
    if (!targetClient) return items;
    const emailLower = (targetClient.clientEmail || '').toLowerCase();
    return items.filter(
      (item) => item.clientId === targetClient.id || (emailLower && (item.clientEmail || '').toLowerCase() === emailLower)
    );
  };

  const tasks = filterByClient(ds.calendarTasks).filter((t) => (t.date || '').startsWith(ym));
  const briefings = filterByClient(ds.briefings).filter((b) => (b.desiredDate || '').startsWith(ym));
  const deliverables = filterByClient(ds.deliverables).filter((d) => (d.dueDate || '').startsWith(ym));
  const holidays = includeHolidays ? getImportantDatesForMonth(year, month) : [];

  const byDate = {};
  const entries = [];
  const weekdayForIso = (iso) => {
    const [y, m, d] = iso.split('-').map(Number);
    const idx = new Date(y, m - 1, d).getDay();
    return { short: weekdaysShort[idx] || '', full: weekdaysFull[idx] || '' };
  };
  const pushEntry = (iso, entry) => {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return;
    if (!byDate[iso]) byDate[iso] = [];
    const wd = weekdayForIso(iso);
    const fullEntry = { ...entry, date: iso, weekdayShort: wd.short, weekdayFull: wd.full };
    byDate[iso].push(fullEntry);
    entries.push(fullEntry);
  };

  const holidayKindLabel = {
    feriado: 'Feriado',
    educacao: 'Data da Educação',
    comemorativa: 'Data Comemorativa',
  };

  holidays.forEach((h) => {
    pushEntry(h.date, {
      kind: h.kind,
      kindLabel: holidayKindLabel[h.kind] || 'Data especial',
      title: h.title,
      details: h.tip || '',
      clientName: targetClient?.name || 'Yuuki',
    });
  });

  tasks.forEach((t) => {
    pushEntry(t.date, {
      kind: 'task',
      kindLabel: 'Tarefa',
      title: t.title,
      details: t.done ? 'Concluída' : 'Pendente',
      done: Boolean(t.done),
      clientName: t.clientName || targetClient?.name || '',
    });
  });

  briefings.forEach((b) => {
    const statusLabel = (BRIEFING_STATUS[b.status] || {}).label || b.status || '';
    const formatLabel = BRIEFING_FORMATS[b.format] || b.format || '';
    pushEntry(b.desiredDate, {
      kind: 'briefing',
      kindLabel: 'Briefing',
      title: b.title,
      details: [formatLabel, statusLabel].filter(Boolean).join(' • '),
      clientName: b.clientName || targetClient?.name || '',
    });
  });

  deliverables.forEach((d) => {
    const statusLabel = (DELIVERABLE_STATUS[d.status] || {}).label || d.status || '';
    const catLabel = CATEGORY_LABELS[d.category] || d.category || '';
    pushEntry(d.dueDate, {
      kind: 'deliverable',
      kindLabel: 'Entrega',
      title: d.title,
      details: [catLabel, statusLabel].filter(Boolean).join(' • '),
      clientName: d.clientName || targetClient?.name || '',
    });
  });

  const orderRank = { feriado: 0, educacao: 1, comemorativa: 2, deliverable: 3, briefing: 4, task: 5 };
  entries.sort((a, b) => a.date.localeCompare(b.date) || (orderRank[a.kind] ?? 9) - (orderRank[b.kind] ?? 9));

  const clientName = targetClient?.name || 'Todos os clientes';
  const slug = clientName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return {
    ym,
    year,
    month,
    monthLabel,
    daysInMonth,
    firstDayOfWeek,
    clientName,
    fileBase: `calendario-yuuki-${slug || 'portal'}-${ym}`,
    includeHolidays,
    counts: {
      tasks: tasks.length,
      briefings: briefings.length,
      deliverables: deliverables.length,
      holidays: holidays.length,
      total: entries.length,
    },
    byDate,
    entries,
  };
}

function exportCalendarCsv(data) {
  const csvCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const header = ['Data', 'Dia da Semana', 'Tipo', 'Título', 'Detalhes / Status', 'Cliente'];
  const rows = [header.map(csvCell).join(';')];
  data.entries.forEach((item) => {
    rows.push(
      [
        formatDateBr(item.date),
        item.weekdayFull,
        item.kindLabel,
        item.title,
        item.details,
        item.clientName,
      ]
        .map(csvCell)
        .join(';')
    );
  });
  triggerFileDownload(`${data.fileBase}.csv`, `\uFEFF${rows.join('\r\n')}`, 'text/csv;charset=utf-8');
  showToast('Planilha do calendário (.csv) baixada!');
}

function exportCalendarIcs(data) {
  const escIcs = (str) =>
    String(str ?? '')
      .replace(/\\/g, '\\\\')
      .replace(/\r?\n/g, '\\n')
      .replace(/,/g, '\\,')
      .replace(/;/g, '\\;');

  const nextDayIcs = (iso) => {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + 1));
    return `${dt.getUTCFullYear()}${String(dt.getUTCMonth() + 1).padStart(2, '0')}${String(dt.getUTCDate()).padStart(2, '0')}`;
  };

  const dtstamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Yuuki Marketing Educacional//Calendario Editorial//PT-BR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escIcs(`Calendário Yuuki — ${data.clientName} (${data.monthLabel})`)}`,
  ];

  data.entries.forEach((item, idx) => {
    const start = item.date.replace(/-/g, '');
    const end = nextDayIcs(item.date);
    const summary = `[${item.kindLabel}] ${item.title}`;
    const descParts = [`Cliente: ${item.clientName}`];
    if (item.details) descParts.push(item.details);
    lines.push(
      'BEGIN:VEVENT',
      `UID:yuuki-${data.ym}-${start}-${idx}@yuukimarketing.com`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:${escIcs(summary)}`,
      `DESCRIPTION:${escIcs(descParts.join(' | '))}`,
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');
  triggerFileDownload(`${data.fileBase}.ics`, `${lines.join('\r\n')}\r\n`, 'text/calendar;charset=utf-8');
  showToast('Arquivo de agenda (.ics) baixado! Importe no Google Agenda, Apple ou Outlook.');
}

async function exportCalendarWhatsApp(data) {
  const lines = [
    `*Calendário Editorial Yuuki — ${data.monthLabel}*`,
    `Cliente: *${data.clientName}*`,
    `Resumo: ${data.counts.tasks} tarefa(s) • ${data.counts.briefings} briefing(s) • ${data.counts.deliverables} entrega(s)${
      data.includeHolidays ? ` • ${data.counts.holidays} data(s) do mês` : ''
    }`,
    '',
  ];

  if (data.entries.length === 0) {
    lines.push('Nenhum item agendado neste mês.');
  } else {
    const groupedDates = Object.keys(data.byDate).sort();
    groupedDates.forEach((iso) => {
      const items = data.byDate[iso] || [];
      if (items.length === 0) return;
      lines.push(`*${formatDateBr(iso)} (${items[0].weekdayShort})*`);
      items.forEach((item) => {
        const statusMark = item.kind === 'task' ? (item.done ? ' [Concluída]' : '') : '';
        const extra = item.details && item.kind !== 'task' ? ` — ${item.details}` : '';
        lines.push(`- [${item.kindLabel}] ${item.title}${statusMark}${extra}`);
      });
      lines.push('');
    });
  }

  lines.push('_Gerado pelo Portal Yuuki | Marketing Educacional_');
  const text = lines.join('\n').trim();

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast('Resumo do mês copiado! Agora é só colar no WhatsApp.');
  } catch {
    showToast('Não foi possível copiar automaticamente. Tente baixar em PDF ou CSV.', 'error');
  }
}

function exportCalendarPdfPrint(data) {
  const weekdays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const cells = [];
  for (let i = 0; i < data.firstDayOfWeek; i += 1) cells.push({ empty: true });
  for (let day = 1; day <= data.daysInMonth; day += 1) {
    const iso = `${data.ym}-${String(day).padStart(2, '0')}`;
    const dow = (data.firstDayOfWeek + day - 1) % 7;
    cells.push({
      empty: false,
      day,
      iso,
      isWeekend: dow === 0 || dow === 6,
      items: data.byDate[iso] || [],
    });
  }
  while (cells.length % 7 !== 0) cells.push({ empty: true });

  const pillColor = {
    feriado: 'background:#FFF1F2;border-color:#FECDD3;color:#BE123C;',
    educacao: 'background:#F5F3FF;border-color:#DDD6FE;color:#5B21B6;',
    comemorativa: 'background:#FFFBEB;border-color:#FDE68A;color:#92400E;',
    task: 'background:#ECFEFF;border-color:#A5F3FC;color:#0E7490;',
    briefing: 'background:#FFF5EE;border-color:#FFD7BA;color:#C2410C;',
    deliverable: 'background:#ECFDF5;border-color:#A7F3D0;color:#047857;',
  };

  const origin = window.location.origin;
  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(`Calendário Editorial Yuuki — ${data.clientName} (${data.monthLabel})`)}</title>
  <style>
    @page { size: A4 landscape; margin: 10mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif; color: #0F172A; margin: 0; background: #FFFFFF; }
    .top-bar { height: 6px; background: linear-gradient(90deg, #FF7314, #FB923C, #FF7314); border-radius: 999px; margin-bottom: 14px; }
    .header { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 14px; padding-bottom: 12px; border-bottom: 1px solid #FFD7BA; }
    .brand { display: flex; align-items: center; gap: 12px; }
    .brand img { height: 34px; width: auto; object-fit: contain; }
    .kicker { font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #FF7314; }
    h1 { font-size: 20px; font-weight: 800; margin: 2px 0 0; color: #0F172A; }
    .sub { font-size: 12px; color: #475569; margin: 2px 0 0; }
    .stats { display: flex; gap: 8px; flex-wrap: wrap; }
    .stat { padding: 6px 10px; border-radius: 10px; background: #FFF5EE; border: 1px solid #FFD7BA; font-size: 11px; color: #9A3412; font-weight: 700; }
    .stat strong { color: #0F172A; margin-left: 4px; }
    .grid-wrap { border: 1px solid #FFD7BA; border-radius: 14px; overflow: hidden; }
    .weekdays { display: grid; grid-template-columns: repeat(7, 1fr); background: #FF7314; color: #FFFFFF; }
    .weekdays div { text-align: center; padding: 7px 4px; font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; }
    .days { display: grid; grid-template-columns: repeat(7, 1fr); }
    .cell { min-height: 78px; padding: 5px; border-right: 1px solid #E2E8F0; border-bottom: 1px solid #E2E8F0; background: #FFFFFF; }
    .cell:nth-child(7n) { border-right: none; }
    .cell.empty { background: #F8FAFC; }
    .cell.weekend { background: #FFFBF7; }
    .day-num { font-size: 11px; font-weight: 800; color: #1E293B; margin-bottom: 4px; }
    .pill { font-size: 9px; line-height: 1.25; font-weight: 700; padding: 2px 5px; border-radius: 5px; border: 1px solid; margin-bottom: 3px; word-break: break-word; }
    .pill.done { text-decoration: line-through; opacity: 0.65; }
    .agenda { margin-top: 18px; page-break-before: auto; }
    .agenda h2 { font-size: 14px; font-weight: 800; color: #0F172A; margin: 0 0 8px; }
    table { width: 100%; border-collapse: collapse; font-size: 11px; }
    th { text-align: left; padding: 7px 8px; background: #FFF5EE; color: #9A3412; border-bottom: 1px solid #FFD7BA; font-size: 10px; text-transform: uppercase; }
    td { padding: 6px 8px; border-bottom: 1px solid #E2E8F0; vertical-align: top; }
    .badge { display: inline-block; padding: 2px 6px; border-radius: 999px; font-size: 9px; font-weight: 800; border: 1px solid; }
    .footer { margin-top: 14px; font-size: 10px; color: #64748B; display: flex; justify-content: space-between; }
  </style>
</head>
<body>
  <div class="top-bar"></div>
  <div class="header">
    <div class="brand">
      <img src="${origin}/logo-yuuki.png" alt="Yuuki" />
      <div>
        <div class="kicker">Calendário Editorial Yuuki</div>
        <h1>${escapeHtml(data.monthLabel)} — ${escapeHtml(data.clientName)}</h1>
        <p class="sub">Planejamento mensal de conteúdo, briefings, entregas${data.includeHolidays ? ' e datas importantes' : ''}</p>
      </div>
    </div>
    <div class="stats">
      <div class="stat">Tarefas<strong>${data.counts.tasks}</strong></div>
      <div class="stat">Briefings<strong>${data.counts.briefings}</strong></div>
      <div class="stat">Entregas<strong>${data.counts.deliverables}</strong></div>
      ${data.includeHolidays ? `<div class="stat">Datas<strong>${data.counts.holidays}</strong></div>` : ''}
    </div>
  </div>

  <div class="grid-wrap">
    <div class="weekdays">
      ${weekdays.map((w) => `<div>${w}</div>`).join('')}
    </div>
    <div class="days">
      ${cells
        .map((cell) => {
          if (cell.empty) return `<div class="cell empty"></div>`;
          return `
            <div class="cell ${cell.isWeekend ? 'weekend' : ''}">
              <div class="day-num">${cell.day}</div>
              ${cell.items
                .map(
                  (item) =>
                    `<div class="pill ${item.done ? 'done' : ''}" style="${pillColor[item.kind] || pillColor.task}">${escapeHtml(item.title)}</div>`
                )
                .join('')}
            </div>
          `;
        })
        .join('')}
    </div>
  </div>

  ${
    data.entries.length > 0
      ? `<div class="agenda">
           <h2>Detalhamento do mês (${data.entries.length} ${data.entries.length === 1 ? 'item' : 'itens'})</h2>
           <table>
             <thead>
               <tr>
                 <th style="width:92px;">Data</th>
                 <th style="width:120px;">Tipo</th>
                 <th>Título</th>
                 <th style="width:220px;">Detalhes / Status</th>
               </tr>
             </thead>
             <tbody>
               ${data.entries
                 .map(
                   (item) => `
                     <tr>
                       <td><strong>${escapeHtml(formatDateBr(item.date))}</strong><br /><span style="color:#64748B;font-size:10px;">${escapeHtml(item.weekdayShort)}</span></td>
                       <td><span class="badge" style="${pillColor[item.kind] || pillColor.task}">${escapeHtml(item.kindLabel)}</span></td>
                       <td><strong>${escapeHtml(item.title)}</strong></td>
                       <td style="color:#475569;">${escapeHtml(item.details || '—')}</td>
                     </tr>
                   `
                 )
                 .join('')}
             </tbody>
           </table>
         </div>`
      : ''
  }

  <div class="footer">
    <span>Yuuki | Marketing Educacional</span>
    <span>Gerado em ${escapeHtml(formatDateBr(todayIso()))}</span>
  </div>
</body>
</html>`;

  const oldFrame = document.getElementById('yuuki-calendar-print-frame');
  if (oldFrame) oldFrame.remove();

  const iframe = document.createElement('iframe');
  iframe.id = 'yuuki-calendar-print-frame';
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.setAttribute('aria-hidden', 'true');
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow?.document;
  if (!doc) {
    showToast('Não foi possível abrir a impressão agora. Tente baixar em CSV ou ICS.', 'error');
    iframe.remove();
    return;
  }

  doc.open();
  doc.write(html);
  doc.close();

  const triggerPrint = () => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } catch {
      showToast('Não foi possível abrir a janela de impressão/PDF.', 'error');
    }
    setTimeout(() => iframe.remove(), 60000);
  };

  setTimeout(triggerPrint, 250);
  showToast('Abrindo visualização pronta para salvar em PDF ou imprimir!');
}

function openCalendarExportModal(fixedClientId = '') {
  const root = document.getElementById('modal-root');
  if (!root) return;

  document.body.style.overflow = 'hidden';
  let includeHolidays = Boolean(state.calendarShowHolidays);

  const renderExportModal = () => {
    const data = buildCalendarMonthExportData(fixedClientId, includeHolidays);
    root.innerHTML = `
      <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-lg p-4 sm:p-7 my-auto space-y-3.5 sm:space-y-5 max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 pb-3 sm:pb-4 border-b border-[#E2E8F0]">
            <div class="min-w-0">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
                Exportar Calendário
              </span>
              <h2 class="mt-1.5 font-display text-lg sm:text-xl font-extrabold text-[#0F172A] leading-tight">${escapeHtml(data.monthLabel)}</h2>
              <p class="text-xs text-[#64748B] mt-0.5">Cliente: <strong class="text-[#0F172A]">${escapeHtml(data.clientName)}</strong></p>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer shrink-0">✕</button>
          </div>

          <div class="grid grid-cols-4 gap-1.5 sm:gap-2 text-center">
            <div class="p-2 sm:p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <p class="text-[10px] sm:text-[11px] font-semibold text-[#64748B]">Tarefas</p>
              <p class="font-display text-sm sm:text-base font-extrabold text-[#0F172A]">${data.counts.tasks}</p>
            </div>
            <div class="p-2 sm:p-2.5 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA]">
              <p class="text-[10px] sm:text-[11px] font-semibold text-[#C2410C]">Briefings</p>
              <p class="font-display text-sm sm:text-base font-extrabold text-[#FF7314]">${data.counts.briefings}</p>
            </div>
            <div class="p-2 sm:p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <p class="text-[10px] sm:text-[11px] font-semibold text-emerald-700">Entregas</p>
              <p class="font-display text-sm sm:text-base font-extrabold text-emerald-800">${data.counts.deliverables}</p>
            </div>
            <div class="p-2 sm:p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <p class="text-[10px] sm:text-[11px] font-semibold text-[#64748B]">Datas</p>
              <p class="font-display text-sm sm:text-base font-extrabold text-[#0F172A]">${data.counts.holidays}</p>
            </div>
          </div>

          <label class="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
            <span class="text-xs sm:text-sm font-semibold text-[#0F172A] leading-snug">Incluir feriados e datas comemorativas no arquivo</span>
            <input id="chk-export-holidays" type="checkbox" ${includeHolidays ? 'checked' : ''} class="w-4 h-4 accent-[#FF7314] cursor-pointer shrink-0" />
          </label>

          <div class="space-y-2 sm:space-y-2.5">
            <button type="button" id="btn-export-pdf"
              class="btn-shine w-full p-3 sm:p-4 rounded-2xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-left shadow-md shadow-[#FF7314]/25 transition-all cursor-pointer flex items-center justify-between gap-3">
              <div class="min-w-0">
                <p class="font-display font-bold text-sm sm:text-base">Baixar em PDF / Imprimir</p>
                <p class="text-[11px] sm:text-xs text-white/90 mt-0.5 leading-snug">Calendário visual em grade A4 + tabela detalhada da Yuuki.</p>
              </div>
              <span class="px-2.5 py-1 rounded-lg bg-white/20 text-xs font-extrabold shrink-0">PDF</span>
            </button>

            <button type="button" id="btn-export-csv"
              class="w-full p-3 sm:p-3.5 rounded-2xl bg-white hover:bg-[#FFF5EE] border border-[#E2E8F0] hover:border-[#FFD7BA] text-left transition-all cursor-pointer flex items-center justify-between gap-3">
              <div class="min-w-0">
                <p class="font-display font-bold text-xs sm:text-sm text-[#0F172A]">Baixar Planilha (Excel / Google Sheets)</p>
                <p class="text-[11px] sm:text-xs text-[#64748B] mt-0.5 leading-snug">Arquivo .csv pronto com datas, tipos, títulos e status.</p>
              </div>
              <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] text-xs font-extrabold shrink-0">.CSV</span>
            </button>

            <button type="button" id="btn-export-ics"
              class="w-full p-3 sm:p-3.5 rounded-2xl bg-white hover:bg-[#FFF5EE] border border-[#E2E8F0] hover:border-[#FFD7BA] text-left transition-all cursor-pointer flex items-center justify-between gap-3">
              <div class="min-w-0">
                <p class="font-display font-bold text-xs sm:text-sm text-[#0F172A]">Baixar para Google Agenda / Celular</p>
                <p class="text-[11px] sm:text-xs text-[#64748B] mt-0.5 leading-snug">Arquivo .ics para importar direto na sua agenda.</p>
              </div>
              <span class="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] text-xs font-extrabold shrink-0">.ICS</span>
            </button>

            <button type="button" id="btn-export-whatsapp"
              class="w-full p-3 sm:p-3.5 rounded-2xl bg-white hover:bg-emerald-50/70 border border-[#E2E8F0] hover:border-emerald-200 text-left transition-all cursor-pointer flex items-center justify-between gap-3">
              <div class="min-w-0">
                <p class="font-display font-bold text-xs sm:text-sm text-[#0F172A]">Copiar resumo pronto para WhatsApp</p>
                <p class="text-[11px] sm:text-xs text-[#64748B] mt-0.5 leading-snug">Texto organizado por data para colar no grupo da escola.</p>
              </div>
              <span class="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold shrink-0">Copiar</span>
            </button>
          </div>
        </div>
      </div>
    `;

    root.querySelector('[data-modal-backdrop]')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget || e.target.closest('[data-close-modal]')) closeModal();
    });
    root.querySelector('#chk-export-holidays')?.addEventListener('change', (e) => {
      includeHolidays = Boolean(e.target.checked);
      renderExportModal();
    });
    root.querySelector('#btn-export-pdf')?.addEventListener('click', () => {
      exportCalendarPdfPrint(data);
    });
    root.querySelector('#btn-export-csv')?.addEventListener('click', () => {
      exportCalendarCsv(data);
    });
    root.querySelector('#btn-export-ics')?.addEventListener('click', () => {
      exportCalendarIcs(data);
    });
    root.querySelector('#btn-export-whatsapp')?.addEventListener('click', async () => {
      await exportCalendarWhatsApp(data);
    });
  };

  renderExportModal();
}

function openIdeaModal(existingItem = null, fixedClientId = '') {
  if (!requireAuthForMutation(state.view === 'open-admin' || state.isAdmin)) return;
  if (state.clients.length === 0) {
    showToast('Cadastre ao menos um cliente primeiro.', 'info');
    return;
  }
  const root = document.getElementById('modal-root');
  if (!root) return;
  const isEdit = Boolean(existingItem);
  const selectedClientId = existingItem?.clientId || fixedClientId || state.adminSelectedClientId || (state.filterClient !== 'all' ? state.filterClient : state.clients[0].id);

  root.innerHTML = `
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-2xl w-full max-w-xl p-6 sm:p-8 my-auto">
        <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-xl font-extrabold">${isEdit ? 'Editar Ideia' : 'Lançar Nova Ideia'}</h2>
          <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] cursor-pointer">✕</button>
        </div>
        <form id="modal-idea-form" class="mt-5 space-y-4">
          ${state.isAdmin ? `<div><label class="block text-xs font-bold mb-1">Cliente *</label><select name="clientId" required class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${state.clients.map((c) => `<option value="${escapeHtml(c.id)}" ${selectedClientId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}</select></div>` : `<input type="hidden" name="clientId" value="${escapeHtml(selectedClientId)}" />`}
          <div><label class="block text-xs font-bold mb-1">Título da ideia *</label><input name="title" type="text" required maxlength="140" value="${escapeHtml(existingItem?.title || '')}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          <div><label class="block text-xs font-bold mb-1">Gancho / Roteiro curto</label><textarea name="hook" rows="3" maxlength="600" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${escapeHtml(existingItem?.hook || '')}</textarea></div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div><label class="block text-xs font-bold mb-1">Categoria *</label><select name="category" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${Object.entries(IDEA_CATEGORIES).map(([k, v]) => `<option value="${k}" ${existingItem?.category === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
            <div><label class="block text-xs font-bold mb-1">Prioridade *</label><select name="priority" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm"><option value="media" ${(existingItem?.priority || 'media') === 'media' ? 'selected' : ''}>Média</option><option value="alta" ${existingItem?.priority === 'alta' ? 'selected' : ''}>Alta</option><option value="baixa" ${existingItem?.priority === 'baixa' ? 'selected' : ''}>Baixa</option></select></div>
            <div><label class="block text-xs font-bold mb-1">Mês sugerido</label><input name="targetMonth" type="month" value="${escapeHtml(existingItem?.targetMonth || currentMonthStr())}" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          </div>
          <div><label class="block text-xs font-bold mb-1">Link de inspiração (https://)</label><input name="referenceUrl" type="url" maxlength="500" value="${escapeHtml(existingItem?.referenceUrl || '')}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" /></div>
          ${
            state.isAdmin
              ? `<div class="p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-3">
                   <div><label class="block text-[11px] font-bold mb-1">Status</label><select name="status" class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-xs font-bold">${Object.entries(IDEA_STATUS).map(([k, v]) => `<option value="${k}" ${(existingItem?.status || 'ideia') === k ? 'selected' : ''}>${v.label}</option>`).join('')}</select></div>
                   <div><label class="block text-[11px] font-bold mb-1">Nota da Yuuki</label><textarea name="agencyNotes" rows="2" maxlength="800" class="w-full px-3 py-2 rounded-xl bg-white border border-[#FFD7BA] text-sm">${escapeHtml(existingItem?.agencyNotes || '')}</textarea></div>
                 </div>`
              : ''
          }
          <div class="pt-3 flex items-center justify-end gap-2.5">
            <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
            <button type="submit" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Salvar ideia</button>
          </div>
        </form>
      </div>
    </div>
  `;
  root.querySelector('[data-modal-backdrop]')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget || e.target.closest('[data-close-modal]')) closeModal();
  });
  root.querySelector('#modal-idea-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const clientRecord = state.clients.find((c) => c.id === data.clientId);
    await saveIdeaForm(data, clientRecord, existingItem);
  });
}

// ========================
// MAIN RENDER & EVENT WIRING
// ========================

function render() {
  const root = document.getElementById('app-root');
  if (!root || !state.authReady) return;

  const currentPath = getNormalizedPath();

  if (state.user) {
    // Allow explicit visits to /login (or a client visiting /admin) to switch accounts or jump back to dashboard
    if (
      currentPath === '/login' ||
      currentPath === '/login.html' ||
      currentPath === '/admin-login' ||
      (!state.isAdmin && currentPath === '/admin')
    ) {
      document.title = 'Login — Yuuki | Marketing Educacional';
      root.innerHTML = renderUnifiedLoginScreen();
      wireLoginScreenEvents();
      return;
    }

    if (state.unverifiedAuthError) {
      document.title = 'Ativação Pendente — Yuuki | Marketing Educacional';
      root.innerHTML = renderUnverifiedAuthView();
      document.getElementById('btn-signout')?.addEventListener('click', () => handleSignOut());
      document.getElementById('btn-signout-unverified')?.addEventListener('click', () => handleSignOut());
      return;
    }

    if (state.loadingData) {
      root.innerHTML = `
        ${renderTopBar()}
        <div class="min-h-[calc(100vh-5rem)] bg-[#F8FAFC] flex items-center justify-center px-4">
          <div class="flex items-center gap-3 text-sm font-semibold text-[#475569]">
            <span class="w-5 h-5 rounded-full border-2 border-[#FF7314] border-t-transparent animate-spin"></span>
            <span>Carregando dados do portal...</span>
          </div>
        </div>
      `;
      document.getElementById('btn-signout')?.addEventListener('click', () => handleSignOut());
      return;
    }

    if (state.isAdmin) {
      document.title = 'Painel Admin — Yuuki | Marketing Educacional';
      if (currentPath !== '/admin') {
        if (!IS_GH_PAGES) window.history.replaceState({}, '', '/admin');
      }
      if (state.previewClientId) {
        const target = state.clients.find((c) => c.id === state.previewClientId);
        if (target) {
          root.innerHTML = renderClientDashboard(target, true);
          wireSharedPortalEvents();
          wireClientTabEvents();
          return;
        }
        state.previewClientId = null;
      }
      root.innerHTML = renderAdminDashboard();
      wireAdminEvents();
      wireSharedPortalEvents();
      return;
    }

    document.title = 'Área do Cliente — Yuuki | Marketing Educacional';
    if (currentPath !== '/portal') {
      if (!IS_GH_PAGES) window.history.replaceState({}, '', '/portal');
    }
    const matchedClient = state.clients[0] || null;
    if (matchedClient) {
      root.innerHTML = renderClientDashboard(matchedClient, false);
      wireClientEvents();
      wireClientTabEvents();
      wireSharedPortalEvents();
    } else {
      root.innerHTML = renderUnlinkedClientView();
      wireUnlinkedEvents();
      wireSharedPortalEvents();
    }
    return;
  }

  // Unauthenticated routes
  if (state.view === 'open-admin') {
    document.title = 'Prévia Admin — Yuuki | Marketing Educacional';
    root.innerHTML = renderAdminDashboard();
    wireAdminEvents();
    wireSharedPortalEvents();
    return;
  }
  if (state.view === 'open-client') {
    document.title = 'Prévia Área do Cliente — Yuuki | Marketing Educacional';
    const openClient = PREVIEW_CLIENTS.find((c) => c.id === state.openClientId) || PREVIEW_CLIENTS[0];
    root.innerHTML = renderClientDashboard(openClient, false);
    wireClientEvents();
    wireClientTabEvents();
    wireSharedPortalEvents();
    return;
  }

  document.title = 'Login — Yuuki | Marketing Educacional';
  root.innerHTML = renderUnifiedLoginScreen();
  wireLoginScreenEvents();
}

function wireLoginScreenEvents() {
  document.querySelectorAll('[data-nav-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [v, path] = btn.dataset.navView.split(':');
      setRouteView(v, path);
    });
  });

  // Toggle password visibility directly in DOM without re-rendering (preserves typed values & focus)
  document.querySelectorAll('[data-toggle-pass]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.togglePass;
      const input = targetId ? document.getElementById(targetId) : btn.parentElement?.querySelector('input');
      if (!input) return;
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      btn.textContent = isHidden ? 'Ocultar' : 'Mostrar';
      input.focus();
    });
  });

  // Clear visible error banner as soon as user starts typing again
  const clearInlineError = () => {
    if (state.authError) {
      state.authError = null;
      document.getElementById('login-error-box')?.remove();
    }
  };

  const loginField = document.getElementById('input-login');
  const passField = document.getElementById('input-password');
  loginField?.addEventListener('input', (e) => {
    state.loginInput = e.target.value;
    clearInlineError();
  });
  passField?.addEventListener('input', clearInlineError);

  document.querySelector('[data-action="go-back-dashboard"]')?.addEventListener('click', () => {
    if (!IS_GH_PAGES) window.history.pushState({}, '', state.isAdmin ? '/admin' : '/portal');
    state.authError = null;
    render();
  });

  document.getElementById('form-unified-login')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await handleUnifiedPasswordSignIn(String(fd.get('login') || ''), String(fd.get('password') || ''));
  });
}

function wireSharedPortalEvents() {
  const ds = getActiveDataset();
  document.getElementById('btn-signout')?.addEventListener('click', () => handleSignOut());
  document.getElementById('btn-exit-preview')?.addEventListener('click', () => {
    state.previewClientId = null;
    render();
  });
  document.querySelectorAll('[data-action="exit-preview"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.previewClientId = null;
      render();
    });
  });
  document.querySelectorAll('[data-nav-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [v, path] = btn.dataset.navView.split(':');
      setRouteView(v, path);
    });
  });
  ['select-open-client', 'select-open-client-mobile'].forEach((id) => {
    document.getElementById(id)?.addEventListener('change', (e) => {
      state.openClientId = e.target.value;
      render();
    });
  });

  document.querySelectorAll('[data-action="new-briefing"]').forEach((btn) => {
    btn.addEventListener('click', () => openBriefingModal(null, btn.dataset.clientId || ''));
  });
  document.querySelectorAll('[data-action="edit-briefing"], [data-action="analyze-briefing"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const b = ds.briefings.find((x) => x.id === btn.dataset.id);
      if (b) openBriefingModal(b);
    });
  });
  document.querySelectorAll('[data-action="delete-briefing"]').forEach((btn) => {
    btn.addEventListener('click', () => removeBriefing(btn.dataset.id));
  });
  document.querySelectorAll('[data-action="promote-briefing"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const b = ds.briefings.find((x) => x.id === btn.dataset.id);
      if (b) promoteBriefingToDeliverable(b);
    });
  });

  document.querySelectorAll('[data-action="new-idea"]').forEach((btn) => {
    btn.addEventListener('click', () => openIdeaModal(null, btn.dataset.clientId || ''));
  });
  document.querySelectorAll('[data-action="edit-idea"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = ds.ideas.find((x) => x.id === btn.dataset.id);
      if (i) openIdeaModal(i);
    });
  });
  document.querySelectorAll('[data-action="delete-idea"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = ds.ideas.find((x) => x.id === btn.dataset.id);
      if (i) softDeleteIdea(i);
    });
  });
  document.querySelectorAll('[data-action="restore-idea"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = ds.ideas.find((x) => x.id === btn.dataset.id);
      if (i) restoreIdea(i);
    });
  });
  document.querySelectorAll('[data-action="hard-delete-idea"]').forEach((btn) => {
    btn.addEventListener('click', () => hardDeleteIdea(btn.dataset.id));
  });
  document.querySelectorAll('[data-action="toggle-idea-trash"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.ideaShowDeleted = btn.dataset.mode === 'deleted';
      render();
    });
  });
  document.querySelectorAll('[data-action="upvote-idea"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = ds.ideas.find((x) => x.id === btn.dataset.id);
      if (i) toggleIdeaUpvote(i);
    });
  });
  document.querySelectorAll('[data-action="quick-idea-status"]').forEach((sel) => {
    sel.addEventListener('change', (e) => quickUpdateIdeaStatus(sel.dataset.id, e.target.value));
  });
  document.querySelectorAll('[data-action="quick-idea-priority"]').forEach((sel) => {
    sel.addEventListener('change', (e) => quickUpdateIdeaField(sel.dataset.id, { priority: e.target.value }, 'Prioridade atualizada.'));
  });
  document.getElementById('form-quick-admin-idea')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const title = String(fd.get('title') || '').trim();
    const category = String(fd.get('category') || 'reels');
    const clientRecord = state.clients.find((c) => c.id === form.dataset.clientId);
    if (!title) return;
    await quickCreateIdea(title, category, clientRecord);
    form.reset();
  });
  document.querySelectorAll('[data-action="quick-briefing-status"]').forEach((sel) => {
    sel.addEventListener('change', (e) => quickUpdateBriefing(sel.dataset.id, { status: e.target.value }, 'Status do briefing atualizado.'));
  });
  document.querySelectorAll('[data-action="quick-briefing-verdict"]').forEach((sel) => {
    sel.addEventListener('change', (e) => quickUpdateBriefing(sel.dataset.id, { agencyVerdict: e.target.value }, 'Veredito atualizado.'));
  });
  document.querySelectorAll('[data-form="quick-briefing-analysis"]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const agencyAnalysis = String(fd.get('agencyAnalysis') || '').trim();
      await quickUpdateBriefing(form.dataset.id, { agencyAnalysis }, 'Parecer da Yuuki salvo!');
    });
  });
  document.querySelectorAll('[data-action="promote-idea"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = ds.ideas.find((x) => x.id === btn.dataset.id);
      if (i) promoteIdeaToDeliverable(i);
    });
  });

  document.getElementById('select-filter-client')?.addEventListener('change', (e) => {
    state.filterClient = e.target.value;
    render();
  });
  document.getElementById('select-briefing-status')?.addEventListener('change', (e) => {
    state.briefingFilterStatus = e.target.value;
    render();
  });
  document.getElementById('select-idea-status')?.addEventListener('change', (e) => {
    state.ideaFilterStatus = e.target.value;
    render();
  });
  document.getElementById('select-idea-author')?.addEventListener('change', (e) => {
    state.ideaFilterAuthor = e.target.value;
    render();
  });
  document.getElementById('select-idea-sort')?.addEventListener('change', (e) => {
    state.ideaSort = e.target.value;
    render();
  });
  document.querySelector('[data-action="cal-prev"]')?.addEventListener('click', () => {
    state.calendarMonth = shiftMonth(state.calendarMonth, -1);
    render();
  });
  document.querySelector('[data-action="cal-next"]')?.addEventListener('click', () => {
    state.calendarMonth = shiftMonth(state.calendarMonth, 1);
    render();
  });
  document.querySelector('[data-action="cal-today"]')?.addEventListener('click', () => {
    const today = todayIso();
    state.calendarMonth = today.slice(0, 7);
    state.selectedCalendarDate = today;
    render();
  });
  document.querySelectorAll('[data-action="cal-set-month"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetYm = btn.dataset.ym;
      if (targetYm && /^\d{4}-\d{2}$/.test(targetYm)) {
        state.calendarMonth = targetYm;
        render();
      }
    });
  });
  document.querySelector('[data-action="toggle-cal-holidays"]')?.addEventListener('click', () => {
    state.calendarShowHolidays = !state.calendarShowHolidays;
    render();
  });
  document.querySelectorAll('[data-action="export-calendar-month"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openCalendarExportModal(btn.dataset.clientId || '');
    });
  });
  document.querySelectorAll('[data-action="new-briefing-for-date"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openBriefingModal(null, btn.dataset.clientId || '', {
        title: btn.dataset.title || '',
        desiredDate: btn.dataset.date || '',
      });
    });
  });
  document.querySelectorAll('[data-action="new-deliverable-for-date"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openDeliverableModal(null, btn.dataset.clientId || '', btn.dataset.date || '');
    });
  });
  document.querySelectorAll('[data-action="select-cal-day"]').forEach((cell) => {
    cell.addEventListener('click', (e) => {
      if (
        e.target.closest('button[data-action="new-cal-task"]') ||
        e.target.closest('[data-action="jump-to-briefing"]') ||
        e.target.closest('[data-action="edit-deliverable"]') ||
        e.target.closest('[data-action="new-briefing-for-date"]')
      ) {
        return;
      }
      state.selectedCalendarDate = cell.dataset.date;
      state.editingCalTaskId = null;
      render();
    });
  });
  document.querySelectorAll('[data-action="new-cal-task"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openCalendarTaskModal(btn.dataset.date || state.selectedCalendarDate, btn.dataset.clientId || '');
    });
  });
  document.getElementById('form-quick-cal-task')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const title = String(fd.get('title') || '').trim();
    const date = String(fd.get('date') || state.selectedCalendarDate || todayIso()).trim();
    const clientId = String(fd.get('clientId') || '').trim();
    if (!title) return;
    const clientRecord = state.clients.find((c) => c.id === clientId) || state.clients[0];
    await saveCalendarTask({ title, date }, clientRecord);
  });
  document.querySelectorAll('[data-action="start-edit-cal-task"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!requireAuthForMutation(state.isAdmin)) return;
      state.editingCalTaskId = btn.dataset.id;
      render();
    });
  });
  document.querySelectorAll('[data-action="cancel-edit-cal-task"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.editingCalTaskId = null;
      render();
    });
  });
  document.querySelectorAll('[data-form="inline-edit-cal-task"]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      await updateCalendarTask(form.dataset.id, String(fd.get('title') || ''), String(fd.get('date') || ''));
    });
  });
  document.querySelectorAll('[data-action="toggle-cal-task"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const task = ds.calendarTasks.find((t) => t.id === btn.dataset.id);
      if (task) toggleCalendarTaskDone(task);
    });
  });
  document.querySelectorAll('[data-action="toggle-briefing-done"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const b = ds.briefings.find((x) => x.id === btn.dataset.id);
      if (!b) return;
      const nextDone = b.status !== 'concluido';
      quickUpdateBriefing(
        b.id,
        { status: nextDone ? 'concluido' : 'aprovado_producao' },
        nextDone
          ? '✓ Tarefa marcada como feita! O cliente já vê como concluída.'
          : 'Briefing reaberto como "Aprovado p/ produção".'
      );
    });
  });
  document.querySelectorAll('[data-action="delete-cal-task"]').forEach((btn) => {
    btn.addEventListener('click', () => removeCalendarTask(btn.dataset.id));
  });
  document.querySelectorAll('[data-action="jump-calendar-date"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const iso = btn.dataset.date || todayIso();
      state.calendarMonth = iso.slice(0, 7);
      state.selectedCalendarDate = iso;
      if ((state.isAdmin && !state.previewClientId) || (isOpenPreviewMode() && state.view === 'open-admin')) {
        state.adminClientTab = 'calendar';
      } else {
        state.clientTab = 'calendar';
      }
      render();
    });
  });
  document.querySelectorAll('[data-action="jump-to-briefing"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const b = ds.briefings.find((x) => x.id === btn.dataset.id);
      if (state.isAdmin && !state.previewClientId && b) {
        openBriefingModal(b);
        return;
      }
      if ((state.isAdmin && !state.previewClientId) || (isOpenPreviewMode() && state.view === 'open-admin')) {
        state.adminClientTab = 'briefings';
      } else {
        state.clientTab = 'briefings';
      }
      render();
    });
  });
}

function wireClientTabEvents() {
  document.querySelectorAll('[data-client-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.clientTab = btn.dataset.clientTab;
      render();
    });
  });
}

function wireAdminEvents() {
  const ds = getActiveDataset();
  document.getElementById('btn-seed-clients')?.addEventListener('click', seedPortfolioClients);
  document.getElementById('btn-open-new-client')?.addEventListener('click', () => openClientModal(null));
  document.getElementById('btn-open-new-deliverable')?.addEventListener('click', () => openDeliverableModal(null, state.adminSelectedClientId || ''));

  document.querySelectorAll('[data-action="open-admin-client"]').forEach((el) => {
    el.addEventListener('click', () => {
      const nextId = el.dataset.id;
      if (!nextId) return;
      if (state.adminSelectedClientId !== nextId) {
        state.adminSelectedClientId = nextId;
        state.adminClientTab = 'calendar';
        state.ideaShowDeleted = false;
        state.briefingFilterStatus = 'all';
        state.ideaFilterStatus = 'all';
        state.ideaFilterAuthor = 'all';
        state.deliverableFilterStatus = 'all';
        state.editingCalTaskId = null;
      }
      render();
    });
  });
  document.querySelectorAll('[data-action="back-admin-clients"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.adminSelectedClientId = null;
      state.adminShowStudioHub = false;
      state.editingCalTaskId = null;
      render();
    });
  });
  document.querySelectorAll('[data-action="toggle-admin-studio-hub"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.adminShowStudioHub = !state.adminShowStudioHub;
      state.adminShowRequests = false;
      state.studioFilterStatus = 'all';
      render();
      if (state.adminShowStudioHub && state.isAdmin && !isOpenPreviewMode()) {
        adminStudio.loadStudioOrders(false);
      }
    });
  });
  document.querySelectorAll('[data-action="toggle-admin-requests"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.adminShowRequests = !state.adminShowRequests;
      render();
    });
  });
  document.querySelectorAll('[data-action="download-admin-backup"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!requireAuthForMutation(true) || !state.user) return;
      const origText = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Gerando...';
      try {
        const token = await state.user.getIdToken();
        const resp = await fetch(apiUrl('/api/admin/backup-export'), {
          method: 'GET',
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!resp.ok) {
          const errBody = await resp.json().catch(() => ({}));
          throw new Error(errBody.error || 'Não foi possível gerar o backup.');
        }
        const blob = await resp.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `yuuki-backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        showToast('Backup completo (JSON) baixado com sucesso!');
      } catch (err) {
        showToast(err?.message || 'Erro ao gerar backup.', 'error');
      } finally {
        btn.disabled = false;
        btn.textContent = origText;
      }
    });
  });
  document.querySelectorAll('[data-admin-client-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.adminClientTab = btn.dataset.adminClientTab;
      state.editingCalTaskId = null;
      render();
    });
  });

  adminStudio.wireEvents({
    setFilter: (val) => {
      state.studioFilterStatus = val;
      render();
    },
    getOrders: () => ds.studioOrders || [],
  });

  document.querySelectorAll('[data-action="quick-client-status"]').forEach((sel) => {
    sel.addEventListener('change', (e) => quickUpdateClientStatus(sel.dataset.id, e.target.value));
  });
  document.querySelectorAll('[data-action="new-deliverable-for-client"]').forEach((btn) => {
    btn.addEventListener('click', () => openDeliverableModal(null, btn.dataset.clientId || state.adminSelectedClientId || ''));
  });
  document.querySelectorAll('[data-action="quick-del-status"]').forEach((sel) => {
    sel.addEventListener('change', (e) => quickUpdateDeliverable(sel.dataset.id, { status: e.target.value }, 'Status da entrega atualizado.'));
  });
  document.querySelectorAll('[data-action="quick-del-date"]').forEach((inp) => {
    inp.addEventListener('change', (e) => quickUpdateDeliverable(inp.dataset.id, { dueDate: e.target.value }, 'Prazo atualizado no calendário!'));
  });

  const searchInput = document.getElementById('input-client-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      const caret = e.target.selectionStart;
      render();
      const restored = document.getElementById('input-client-search');
      if (restored) {
        restored.focus();
        if (typeof caret === 'number') restored.setSelectionRange(caret, caret);
      }
    });
  }

  document.getElementById('select-del-status')?.addEventListener('change', (e) => {
    state.deliverableFilterStatus = e.target.value;
    render();
  });

  document.querySelectorAll('[data-action="preview-client"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (isOpenPreviewMode()) {
        state.openClientId = btn.dataset.id;
        setRouteView('open-client', '/portal');
      } else {
        state.previewClientId = btn.dataset.id;
        render();
      }
    });
  });
  document.querySelectorAll('[data-action="set-client-password"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const client = ds.clients.find((c) => c.id === btn.dataset.id);
      if (client) openSetPasswordModal(client);
    });
  });
  document.querySelectorAll('[data-action="edit-client"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const client = ds.clients.find((c) => c.id === btn.dataset.id);
      if (client) openClientModal(client);
    });
  });
  document.querySelectorAll('[data-action="delete-client"]').forEach((btn) => {
    btn.addEventListener('click', () => removeClient(btn.dataset.id, btn.dataset.name));
  });
  document.querySelectorAll('[data-action="edit-deliverable"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const item = ds.deliverables.find((d) => d.id === btn.dataset.id);
      if (item) openDeliverableModal(item);
    });
  });
  document.querySelectorAll('[data-action="delete-deliverable"]').forEach((btn) => {
    btn.addEventListener('click', () => removeDeliverable(btn.dataset.id));
  });
  document.querySelectorAll('[data-action="approve-request"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const req = ds.accessRequests.find((r) => r.id === btn.dataset.id);
      if (req) approveAccessRequest(req);
    });
  });
  document.querySelectorAll('[data-action="decline-request"]').forEach((btn) => {
    btn.addEventListener('click', () => declineAccessRequest(btn.dataset.id));
  });
}

function wireClientEvents() {
  document.getElementById('btn-toggle-profile')?.addEventListener('click', () => {
    if (!requireAuthForMutation(false)) return;
    state.editingProfile = !state.editingProfile;
    render();
  });

  document.getElementById('form-client-profile')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    await clientUpdateContact(
      form.dataset.id,
      String(fd.get('contactName') || ''),
      String(fd.get('whatsapp') || ''),
      String(fd.get('instagram') || '')
    );
  });

  document.querySelectorAll('[data-action="client-approve"]').forEach((btn) => {
    btn.addEventListener('click', () => clientReviewDeliverable(btn.dataset.id, 'aprovado', ''));
  });
  document.querySelectorAll('[data-action="toggle-revision"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!requireAuthForMutation(false)) return;
      state.revisionTargetId = state.revisionTargetId === btn.dataset.id ? null : btn.dataset.id;
      render();
    });
  });
  document.querySelectorAll('[data-action="cancel-revision"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.revisionTargetId = null;
      render();
    });
  });
  document.querySelectorAll('[data-form="client-revision"]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      await clientReviewDeliverable(form.dataset.id, 'ajustes', String(fd.get('feedback') || ''));
    });
  });
}

function wireUnlinkedEvents() {
  const form = document.getElementById('form-access-request');
  if (form) {
    const waInput = form.querySelector('input[name="whatsapp"]');
    waInput?.addEventListener('input', (e) => {
      e.target.value = formatWhatsApp(e.target.value);
    });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await submitAccessRequest(Object.fromEntries(new FormData(e.currentTarget).entries()));
    });
  }
  document.querySelectorAll('[data-action="cancel-request"]').forEach((btn) => {
    btn.addEventListener('click', () => cancelOwnRequest(btn.dataset.id));
  });
}
