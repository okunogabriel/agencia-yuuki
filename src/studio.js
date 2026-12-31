// Public "Estúdio de Edições" Storefront (Freelance Video Editing + Paywalled HD Delivery + Monthly Contract CTA)

const WHATSAPP_BASE = 'https://wa.me/5511989594217';
const CHUNK_SIZE_BYTES = 550 * 1024;
const MAX_VIDEO_SIZE_BYTES = 25 * 1024 * 1024;
const MAX_RECEIPT_SIZE_BYTES = 5 * 1024 * 1024;
const STORAGE_KEY_ORDERS = 'yuuki_studio_saved_orders_v1';

const STATUS_META = {
  enviado: { label: 'Recebido pela Yuuki', step: 1, cls: 'bg-sky-50 text-sky-700 border-sky-200' },
  em_edicao: { label: 'Em edição', step: 2, cls: 'bg-violet-50 text-violet-800 border-violet-200' },
  aguardando_pagamento: { label: 'Edição pronta — Aguardando Pix', step: 3, cls: 'bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]' },
  pagamento_em_analise: { label: 'Comprovante em análise', step: 3, cls: 'bg-amber-50 text-amber-800 border-amber-200' },
  liberado: { label: 'Liberado em HD', step: 4, cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  cancelado: { label: 'Cancelado', step: 0, cls: 'bg-slate-100 text-slate-600 border-slate-200' },
};

const OBJECTIVES = {
  matriculas: 'Captação de Matrículas',
  vendas: 'Vendas / Captação de Clientes',
  autoridade: 'Autoridade & Posicionamento',
  evento: 'Evento / Feira / Cobertura',
  institucional: 'Institucional / Apresentação',
  anuncio: 'Criativo p/ Anúncio (Ads)',
};

const FORMATS = {
  reels: 'Reels / TikTok / Shorts (9:16)',
  youtube: 'YouTube / Horizontal (16:9)',
  stories: 'Stories (9:16)',
  ads: 'Anúncio / Tráfego Pago',
};

const STYLES = {
  dinamico: 'Dinâmico c/ legendas',
  cinematografico: 'Cinematográfico',
  direto: 'Direto ao ponto',
  trend: 'Trend / Viral',
};

const SEGMENTS = [
  'Escola / Colégio',
  'Cursinho / Faculdade',
  'Empresa / Negócio',
  'Professor / Criador',
  'Outro',
];

const DEMO_DELIVERED_ORDER = {
  id: 'demo-order',
  isDemo: true,
  trackingCode: 'YUK-2026DM',
  organizationName: 'Sua Instituição ou Empresa',
  contactName: 'Visitante Demonstração',
  segment: 'Escola / Colégio',
  title: 'Reel Institucional — Exemplo de Entrega Liberada em HD',
  objective: 'matriculas',
  format: 'reels',
  editStyle: 'dinamico',
  briefingNotes:
    'Exemplo real de como seu vídeo final aparece após a confirmação do pagamento no Pix, já com download em alta qualidade e condição especial para fechar contrato mensal.',
  captionsRequested: true,
  musicPreference: 'Trilha moderna e envolvente',
  desiredDate: '',
  urgency: 'normal',
  rawSourceType: 'upload',
  rawFileName: 'video_bruto_exemplo.mp4',
  rawSizeBytes: 12400000,
  rawUploadComplete: true,
  rawDurationSec: 42,
  hasFinalVideo: true,
  finalSourceType: 'upload',
  finalFileName: 'Yuuki_Edicao_Final_HD.mp4',
  finalSizeBytes: 10800000,
  hasPreviewVideo: true,
  adminNotes: 'Edição concluída com cortes dinâmicos, tratamento de cor, áudio limpo e legendas no padrão Yuuki!',
  status: 'liberado',
  priceCents: 18000,
  paymentStatus: 'pago',
  paymentLink: '',
  pixTxId: 'YUK2026DM',
  receiptNote: 'Pix confirmado.',
  hasReceiptFile: false,
};

const state = {
  tab: 'new', // 'new' | 'track'
  publicConfig: {
    defaultPriceCents: 18000,
    expressPriceCents: 26000,
    pixEnabled: true,
    sandboxInstantPayEnabled: true,
  },
  sourceMode: 'upload', // 'upload' | 'link'
  selectedFile: null,
  detectedDuration: 0,
  submitting: false,
  lookupLoading: false,
  lookupError: '',
  activeOrder: null,
  activeSessionToken: '',
  activeAccessKey: '',
  savedOrders: loadSavedOrders(),
  mobileMenuOpen: false,
};

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatBrl(cents) {
  return (Number(cents || 0) / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatBytes(bytes) {
  const n = Number(bytes || 0);
  if (!n) return '';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDuration(sec) {
  const total = Math.max(0, Math.round(Number(sec || 0)));
  if (!total) return '';
  const m = Math.floor(total / 60);
  const s = total % 60;
  return m > 0 ? `${m}m ${String(s).padStart(2, '0')}s` : `${s}s`;
}

function formatDateBr(iso) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

function formatWhatsApp(raw) {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function loadSavedOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ORDERS);
    const list = JSON.parse(raw || '[]');
    return Array.isArray(list) ? list.slice(0, 12) : [];
  } catch {
    return [];
  }
}

function saveOrderToLocal({ id, trackingCode, accessKey, title, organizationName }) {
  const next = [
    { id, trackingCode, accessKey: accessKey || '', title, organizationName, savedAt: Date.now() },
    ...state.savedOrders.filter((o) => o.trackingCode !== trackingCode),
  ].slice(0, 12);
  state.savedOrders = next;
  try {
    localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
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
  el.className = `pointer-events-auto px-4 py-3 rounded-2xl border shadow-lg text-sm font-medium transition-all ${styles}`;
  el.textContent = message;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    setTimeout(() => el.remove(), 250);
  }, 4000);
}

function closeModal() {
  const root = document.getElementById('modal-root');
  if (root) root.innerHTML = '';
  document.body.style.overflow = '';
}

function getAuthHeaders() {
  const headers = {};
  if (state.activeSessionToken) headers['x-studio-token'] = state.activeSessionToken;
  if (state.activeAccessKey) headers['x-studio-key'] = state.activeAccessKey;
  return headers;
}

async function apiJson(url, options = {}) {
  const resp = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
      ...(options.headers || {}),
    },
  });
  const body = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    throw new Error(body.error || `Erro na requisição (${resp.status}).`);
  }
  return body;
}

async function uploadChunks({ orderId, kind, file, onProgress }) {
  const totalChunks = Math.ceil(file.size / CHUNK_SIZE_BYTES);
  for (let index = 0; index < totalChunks; index += 1) {
    const start = index * CHUNK_SIZE_BYTES;
    const end = Math.min(file.size, start + CHUNK_SIZE_BYTES);
    const buf = await file.slice(start, end).arrayBuffer();

    const resp = await fetch(
      `/api/studio/orders/${encodeURIComponent(orderId)}/chunk?kind=${encodeURIComponent(kind)}&index=${index}&total=${totalChunks}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/octet-stream',
          ...getAuthHeaders(),
        },
        body: buf,
      }
    );
    const body = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      throw new Error(body.error || `Erro ao enviar parte ${index + 1}/${totalChunks}.`);
    }
    if (onProgress) onProgress(Math.round(((index + 1) / totalChunks) * 100), index + 1, totalChunks);
  }

  return apiJson(`/api/studio/orders/${encodeURIComponent(orderId)}/complete-upload`, {
    method: 'POST',
    body: JSON.stringify({
      kind,
      fileName: file.name,
      mimeType: file.type || (kind === 'receipt' ? 'image/png' : 'video/mp4'),
    }),
  });
}

function detectVideoDuration(file) {
  return new Promise((resolve) => {
    try {
      const url = URL.createObjectURL(file);
      const vid = document.createElement('video');
      vid.preload = 'metadata';
      vid.onloadedmetadata = () => {
        const dur = Number.isFinite(vid.duration) ? Math.round(vid.duration) : 0;
        URL.revokeObjectURL(url);
        resolve(dur);
      };
      vid.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(0);
      };
      vid.src = url;
    } catch {
      resolve(0);
    }
  });
}

async function copyText(text, okMsg) {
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
    showToast(okMsg);
  } catch {
    showToast('Não foi possível copiar automaticamente.', 'error');
  }
}

// ========================
// RENDERERS
// ========================

function renderHeader() {
  const waQuick = `${WHATSAPP_BASE}?text=${encodeURIComponent('Olá Gabriel! Vim pelo Estúdio de Edições da Yuuki e gostaria de tirar uma dúvida.')}`;
  return `
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        <a href="/" class="flex items-center gap-2.5 shrink-0" aria-label="Yuuki — Página inicial">
          <img src="/logo-yuuki.png" alt="Logo Yuuki" class="h-10 sm:h-11 w-auto object-contain" />
        </a>

        <nav class="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#475569]">
          <a href="/#servicos" class="hover:text-[#FF7314] transition-colors">Serviços</a>
          <a href="/#vitrine-reels" class="hover:text-[#FF7314] transition-colors">Vitrine de Reels</a>
          <a href="/#simulador" class="hover:text-[#FF7314] transition-colors">Simulador</a>
          <a href="/estudio" class="text-[#FF7314] font-extrabold relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5 after:bg-[#FF7314] after:rounded-full">
            Estúdio de Edições
          </a>
        </nav>

        <div class="flex items-center gap-2">
          <a href="/login"
             class="hidden sm:inline-flex items-center px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] transition-colors">
            Área do Cliente
          </a>
          <a href="${waQuick}" target="_blank" rel="noopener noreferrer"
             class="btn-shine inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-sm shadow-[#FF7314]/25">
            <span>WhatsApp</span>
          </a>
          <button type="button" id="btn-mobile-menu" aria-label="Menu"
            class="lg:hidden p-2 rounded-xl text-[#475569] hover:bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
            ☰
          </button>
        </div>
      </div>

      ${
        state.mobileMenuOpen
          ? `<div class="lg:hidden border-t border-[#E2E8F0] bg-white px-4 py-3 space-y-2 text-sm font-semibold">
               <a href="/" class="block py-2 text-[#475569] hover:text-[#FF7314]">Site Principal</a>
               <a href="/#vitrine-reels" class="block py-2 text-[#475569] hover:text-[#FF7314]">Vitrine de Reels</a>
               <a href="/#simulador" class="block py-2 text-[#475569] hover:text-[#FF7314]">Simulador de Payback</a>
               <a href="/estudio" class="block py-2 text-[#FF7314] font-extrabold">Estúdio de Edições</a>
               <a href="/login" class="block py-2 text-[#0F172A] border-t border-[#E2E8F0] pt-3">Área do Cliente (Contratos Mensais) →</a>
             </div>`
          : ''
      }
    </header>
  `;
}

function renderHero() {
  const stdPrice = formatBrl(state.publicConfig.defaultPriceCents);
  const expPrice = formatBrl(state.publicConfig.expressPriceCents);

  return `
    <section class="relative overflow-hidden bg-white border-b border-[#FFD7BA]/70">
      <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF7314] via-[#FB923C] to-[#FF7314]"></div>
      <div class="absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-56 rounded-full bg-[#FFF5EE] blur-3xl opacity-90 pointer-events-none"></div>
      <img src="/logo-yuuki.png" alt="" aria-hidden="true"
           class="hidden md:block pointer-events-none select-none absolute -right-10 -bottom-10 w-64 opacity-[0.05] rotate-12" />

      <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        <div class="max-w-3xl space-y-4">
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-extrabold uppercase tracking-wider">
              <span class="w-2 h-2 rounded-full bg-[#FF7314] animate-pulse shrink-0"></span>
              Estúdio de Edições Avulsas
            </span>
            <span class="px-3 py-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] text-xs font-semibold">
              Sem fidelidade &bull; Para escolas, instituições e empresas
            </span>
          </div>

          <h1 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-[1.12]">
            Suba seu vídeo bruto. Nós editamos no padrão <span class="text-[#FF7314]">Yuuki</span> e você paga só na liberação.
          </h1>
          <p class="text-sm sm:text-base text-[#475569] leading-relaxed">
            Precisa de uma <strong>edição avulsa (freelance)</strong> rápida e profissional para Reels, campanha ou vídeo institucional? Envie o arquivo com um mini-briefing, assista à prévia editada e libere o download final em HD via Pix.
          </p>

          <div class="flex flex-wrap items-center gap-2.5 pt-1 text-xs sm:text-sm">
            <span class="px-3.5 py-2 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#9A3412] font-bold">
              Edição Padrão: <strong class="text-[#FF7314]">${escapeHtml(stdPrice)}</strong>
            </span>
            <span class="px-3.5 py-2 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#334155] font-bold">
              Urgente / Expressa: <strong class="text-[#0F172A]">${escapeHtml(expPrice)}</strong>
            </span>
            <span class="text-xs text-[#64748B]">Já é cliente mensal? <a href="/login" class="font-bold text-[#FF7314] hover:underline">Acesse a Área do Cliente →</a></span>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div class="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-3">
            <div class="w-9 h-9 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] font-display font-extrabold flex items-center justify-center shrink-0">1</div>
            <div>
              <h2 class="font-display font-bold text-sm text-[#0F172A]">Envie o vídeo + mini-briefing</h2>
              <p class="text-xs text-[#64748B] mt-0.5 leading-relaxed">Suba direto aqui (até 25 MB) ou cole o link do Drive/WeTransfer e conte o objetivo.</p>
            </div>
          </div>
          <div class="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-3">
            <div class="w-9 h-9 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] font-display font-extrabold flex items-center justify-center shrink-0">2</div>
            <div>
              <h2 class="font-display font-bold text-sm text-[#0F172A]">Editamos &amp; mandamos prévia</h2>
              <p class="text-xs text-[#64748B] mt-0.5 leading-relaxed">Cortes dinâmicos, tratamento, trilha e legendas no padrão de agência.</p>
            </div>
          </div>
          <div class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3">
            <div class="w-9 h-9 rounded-xl bg-white border border-emerald-200 text-emerald-700 font-display font-extrabold flex items-center justify-center shrink-0">3</div>
            <div>
              <h2 class="font-display font-bold text-sm text-[#0F172A]">Pague no Pix e baixe em HD</h2>
              <p class="text-xs text-[#475569] mt-0.5 leading-relaxed">Confirmado o Pix, o arquivo final sem marca d'água libera na hora para download.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderNewOrderForm() {
  const stdPrice = formatBrl(state.publicConfig.defaultPriceCents);
  const expPrice = formatBrl(state.publicConfig.expressPriceCents);

  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form id="form-studio-order" class="lg:col-span-8 bg-white rounded-3xl border border-[#FFD7BA] shadow-sm p-5 sm:p-8 space-y-6">
        <div class="pb-4 border-b border-[#E2E8F0]">
          <h2 class="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A]">Enviar vídeo avulso para edição</h2>
          <p class="text-xs sm:text-sm text-[#64748B] mt-1">Preencha seus dados, suba o material bruto e conte como deseja a edição. Você receberá na hora um código de acompanhamento.</p>
        </div>

        <div class="space-y-4">
          <p class="text-xs font-extrabold uppercase tracking-wider text-[#FF7314]">1. Dados da instituição ou empresa</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label for="st-org" class="block text-xs font-bold text-[#0F172A] mb-1">Instituição / Empresa *</label>
              <input id="st-org" name="organizationName" type="text" required maxlength="120" placeholder="Ex: Colégio Horizonte / Clínica Vida"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>
            <div>
              <label for="st-contact" class="block text-xs font-bold text-[#0F172A] mb-1">Seu Nome *</label>
              <input id="st-contact" name="contactName" type="text" required maxlength="100" placeholder="Ex: Mariana Silva"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>
            <div>
              <label for="st-segment" class="block text-xs font-bold text-[#0F172A] mb-1">Segmento</label>
              <select id="st-segment" name="segment" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none">
                ${SEGMENTS.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label for="st-wa" class="block text-xs font-bold text-[#0F172A] mb-1">WhatsApp com DDD *</label>
              <input id="st-wa" name="whatsapp" type="tel" required maxlength="30" placeholder="(11) 99999-9999"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>
            <div class="sm:col-span-2">
              <label for="st-email" class="block text-xs font-bold text-[#0F172A] mb-1">E-mail para acompanhamento *</label>
              <input id="st-email" name="email" type="email" required maxlength="160" placeholder="contato@suaempresa.com.br"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>
          </div>
        </div>

        <div class="pt-4 border-t border-[#E2E8F0] space-y-3.5">
          <p class="text-xs font-extrabold uppercase tracking-wider text-[#FF7314]">2. Envie seu vídeo bruto</p>
          <div class="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <button type="button" data-source-mode="upload"
              class="py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                state.sourceMode === 'upload' ? 'bg-[#FF7314] text-white shadow-xs' : 'text-[#475569] hover:text-[#FF7314]'
              }">
              ↑ Subir arquivo (até 25 MB)
            </button>
            <button type="button" data-source-mode="link"
              class="py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                state.sourceMode === 'link' ? 'bg-[#FF7314] text-white shadow-xs' : 'text-[#475569] hover:text-[#FF7314]'
              }">
              🔗 Link Drive / WeTransfer (4K+)
            </button>
          </div>

          <div id="studio-upload-box" class="${state.sourceMode === 'upload' ? '' : 'hidden'}">
            <label id="studio-dropzone" class="flex flex-col items-center justify-center gap-2 p-6 rounded-2xl border-2 border-dashed border-[#FFD7BA] bg-[#FFF5EE]/50 hover:bg-[#FFF5EE] transition-colors cursor-pointer text-center">
              <input id="input-studio-file" type="file" accept="video/mp4,video/quicktime,video/webm,video/*" class="hidden" />
              <span class="w-11 h-11 rounded-2xl bg-white border border-[#FFD7BA] text-[#FF7314] flex items-center justify-center font-extrabold text-xl">↑</span>
              <div>
                <p class="text-sm font-bold text-[#0F172A]">Clique para selecionar seu vídeo ou arraste aqui</p>
                <p class="text-xs text-[#64748B] mt-0.5">MP4, MOV ou WEBM até 25 MB (para arquivos maiores, use a aba Link)</p>
              </div>
              <p id="studio-file-meta" class="text-xs font-extrabold text-[#FF7314] ${state.selectedFile ? '' : 'hidden'}">
                ${
                  state.selectedFile
                    ? `✓ ${escapeHtml(state.selectedFile.name)} (${formatBytes(state.selectedFile.size)}${
                        state.detectedDuration ? ` • ${formatDuration(state.detectedDuration)}` : ''
                      })`
                    : ''
                }
              </p>
            </label>
          </div>

          <div id="studio-link-box" class="${state.sourceMode === 'link' ? '' : 'hidden'}">
            <label for="st-raw-url" class="block text-xs font-bold text-[#0F172A] mb-1">Link da pasta ou arquivo bruto (Google Drive, WeTransfer, Dropbox) *</label>
            <input id="st-raw-url" name="rawExternalUrl" type="url" placeholder="https://drive.google.com/..."
              class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
          </div>
        </div>

        <div class="pt-4 border-t border-[#E2E8F0] space-y-4">
          <p class="text-xs font-extrabold uppercase tracking-wider text-[#FF7314]">3. Mini-briefing da edição</p>
          <div>
            <label for="st-title" class="block text-xs font-bold text-[#0F172A] mb-1">Título do vídeo *</label>
            <input id="st-title" name="title" type="text" required maxlength="140" placeholder="Ex: Reel apresentando o novo espaço da escola"
              class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label for="st-obj" class="block text-xs font-bold text-[#0F172A] mb-1">Objetivo</label>
              <select id="st-obj" name="objective" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                ${Object.entries(OBJECTIVES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}
              </select>
            </div>
            <div>
              <label for="st-fmt" class="block text-xs font-bold text-[#0F172A] mb-1">Formato</label>
              <select id="st-fmt" name="format" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                ${Object.entries(FORMATS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}
              </select>
            </div>
            <div>
              <label for="st-style" class="block text-xs font-bold text-[#0F172A] mb-1">Estilo de edição</label>
              <select id="st-style" name="editStyle" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                ${Object.entries(STYLES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}
              </select>
            </div>
          </div>

          <div>
            <label for="st-notes" class="block text-xs font-bold text-[#0F172A] mb-1">Sobre o que é o vídeo e o que você quer na edição? *</label>
            <textarea id="st-notes" name="briefingNotes" rows="3" required maxlength="1500"
              placeholder="Ex: Quero cortes dinâmicos tirando pausas, legenda chamativa com as cores da minha marca e chamada final convidando para o WhatsApp."
              class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none"></textarea>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label for="st-music" class="block text-xs font-bold text-[#0F172A] mb-1">Música / Referência</label>
              <input id="st-music" name="musicPreference" type="text" maxlength="160" placeholder="Opcional"
                class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>
            <div>
              <label for="st-date" class="block text-xs font-bold text-[#0F172A] mb-1">Prazo desejado</label>
              <input id="st-date" name="desiredDate" type="date"
                class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>
            <div>
              <label for="st-urg" class="block text-xs font-bold text-[#0F172A] mb-1">Prioridade</label>
              <select id="st-urg" name="urgency" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                <option value="normal">Padrão (${escapeHtml(stdPrice)})</option>
                <option value="alta">Alta prioridade (${escapeHtml(stdPrice)})</option>
                <option value="urgente">Urgente / Expressa (${escapeHtml(expPrice)})</option>
              </select>
            </div>
          </div>

          <label class="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
            <input name="captionsRequested" type="checkbox" checked class="w-4 h-4 accent-[#FF7314]" />
            <span class="text-xs sm:text-sm font-semibold text-[#0F172A]">Incluir legendas dinâmicas na edição</span>
          </label>
        </div>

        <div id="studio-progress-box" class="hidden p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-2">
          <div class="flex items-center justify-between text-xs font-bold text-[#C2410C]">
            <span id="studio-progress-label">Enviando seu vídeo...</span>
            <span id="studio-progress-pct">0%</span>
          </div>
          <div class="h-2 rounded-full bg-white overflow-hidden border border-[#FFD7BA]">
            <div id="studio-progress-bar" class="h-full bg-[#FF7314] transition-all duration-150" style="width:0%"></div>
          </div>
        </div>

        <button id="btn-submit-studio" type="submit" ${state.submitting ? 'disabled' : ''}
          class="btn-shine w-full min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#FF7314] hover:bg-[#E55F06] disabled:opacity-60 text-white font-bold text-base shadow-md shadow-[#FF7314]/25 cursor-pointer flex items-center justify-center gap-2">
          <span>Enviar Vídeo para o Estúdio Yuuki →</span>
        </button>
      </form>

      <aside class="lg:col-span-4 space-y-5">
        <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-4">
          <h3 class="font-display text-base font-extrabold text-[#0F172A]">O que está incluso na edição avulsa</h3>
          <ul class="space-y-2.5 text-xs sm:text-sm text-[#475569]">
            <li class="flex items-start gap-2"><span class="text-[#FF7314] font-extrabold">✓</span><span>Cortes dinâmicos e ritmo pensado para retenção</span></li>
            <li class="flex items-start gap-2"><span class="text-[#FF7314] font-extrabold">✓</span><span>Legendas dinâmicas e correção de cor e áudio</span></li>
            <li class="flex items-start gap-2"><span class="text-[#FF7314] font-extrabold">✓</span><span>Trilha sonora + elementos visuais alinhados à sua marca</span></li>
            <li class="flex items-start gap-2"><span class="text-[#FF7314] font-extrabold">✓</span><span>Prévia para você conferir antes de liberar o download final</span></li>
          </ul>
          <div class="pt-3 border-t border-[#E2E8F0]">
            <button type="button" data-action="open-demo-delivery"
              class="w-full py-2.5 px-3.5 rounded-xl bg-[#FFF5EE] hover:bg-[#FF7314] hover:text-white border border-[#FFD7BA] text-[#C2410C] text-xs font-bold transition-colors cursor-pointer">
              Ver exemplo de tela de entrega liberada →
            </button>
          </div>
        </div>

        <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FFF5EE] via-white to-[#FFF5EE] border border-[#FFD7BA] p-5 sm:p-6 space-y-3">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white border border-[#FFD7BA] text-[#FF7314] text-[10px] font-extrabold uppercase tracking-wider">
            Precisa de vídeos todo mês?
          </span>
          <h3 class="font-display text-lg font-extrabold text-[#0F172A] leading-snug">
            Temos planos mensais com valor reduzido por vídeo
          </h3>
          <p class="text-xs text-[#475569] leading-relaxed">
            Escolas e empresas com contrato mensal têm pacote fechado de Reels, calendário editorial, Portal Exclusivo e prioridade na entrega.
          </p>
          <a href="${WHATSAPP_BASE}?text=${encodeURIComponent('Olá Gabriel! Vim pelo Estúdio de Edições e gostaria de saber sobre os planos mensais da Yuuki.')}"
             target="_blank" rel="noopener noreferrer"
             class="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold">
            Consultar contrato mensal no WhatsApp →
          </a>
        </div>
      </aside>
    </div>
  `;
}

function renderTrackLookupAndOrder() {
  return `
    <div class="space-y-6">
      <div class="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-5 sm:p-6 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 class="font-display text-lg sm:text-xl font-extrabold text-[#0F172A]">Acompanhar pedido, pagar Pix ou baixar vídeo em HD</h2>
            <p class="text-xs sm:text-sm text-[#64748B]">Informe o código recebido no envio + seu e-mail ou os 4 últimos dígitos do WhatsApp.</p>
          </div>
          <button type="button" data-action="open-demo-delivery"
            class="px-3.5 py-2 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#C2410C] hover:bg-[#FF7314] hover:text-white text-xs font-bold transition-colors cursor-pointer shrink-0">
            Ver exemplo de entrega + contrato
          </button>
        </div>

        ${state.lookupError ? `<div role="alert" class="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium">${escapeHtml(state.lookupError)}</div>` : ''}

        <form id="form-studio-lookup" class="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div class="sm:col-span-4">
            <label for="lk-code" class="block text-[11px] font-bold text-[#0F172A] mb-1">Código do Pedido *</label>
            <input id="lk-code" name="trackingCode" type="text" required placeholder="Ex: YUK-4821AB"
              class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm uppercase font-mono focus:bg-white focus:border-[#FF7314] focus:outline-none" />
          </div>
          <div class="sm:col-span-5">
            <label for="lk-verify" class="block text-[11px] font-bold text-[#0F172A] mb-1">E-mail ou 4 últimos dígitos do WhatsApp *</label>
            <input id="lk-verify" name="contactVerify" type="text" required placeholder="Ex: 4217 ou contato@escola.com.br"
              class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
          </div>
          <div class="sm:col-span-3 flex items-end">
            <button type="submit" ${state.lookupLoading ? 'disabled' : ''}
              class="btn-shine w-full py-2.5 px-4 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-sm font-bold shadow-sm cursor-pointer">
              ${state.lookupLoading ? 'Buscando...' : 'Abrir Pedido'}
            </button>
          </div>
        </form>

        ${
          state.savedOrders.length > 0
            ? `<div class="pt-3 border-t border-[#E2E8F0] space-y-2">
                 <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">Seus pedidos recentes neste navegador</p>
                 <div class="flex flex-wrap gap-2">
                   ${state.savedOrders
                     .map(
                       (o) => `
                         <button type="button" data-open-saved="${escapeHtml(o.trackingCode)}"
                           class="px-3 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                             state.activeOrder?.trackingCode === o.trackingCode
                               ? 'bg-[#FF7314] text-white border-[#FF7314]'
                               : 'bg-[#FFF5EE] text-[#9A3412] border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white'
                           }">
                           <span class="font-mono">${escapeHtml(o.trackingCode)}</span> &bull; ${escapeHtml(o.title)}
                         </button>
                       `
                     )
                     .join('')}
                 </div>
               </div>`
            : ''
        }
      </div>

      ${state.activeOrder ? renderActiveOrderDetail(state.activeOrder) : ''}
    </div>
  `;
}

function renderOrderTimeline(status) {
  const step = (STATUS_META[status] || STATUS_META.enviado).step;
  const labels = ['1. Recebido', '2. Em edição', '3. Prévia & Pix', '4. Liberado em HD'];
  return `
    <div class="grid grid-cols-4 gap-2">
      ${labels
        .map((lbl, idx) => {
          const active = step >= idx + 1;
          const isCurrent = step === idx + 1;
          return `
            <div class="space-y-1.5">
              <div class="h-2 rounded-full ${active ? (idx === 3 ? 'bg-emerald-500' : 'bg-[#FF7314]') : 'bg-[#E2E8F0]'}"></div>
              <p class="text-[10px] sm:text-xs font-bold leading-tight ${
                isCurrent ? 'text-[#0F172A]' : active ? 'text-[#64748B]' : 'text-[#94A3B8]'
              }">${lbl}</p>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderMonthlyContractUpsellCard(order) {
  const waContractMsg = `${WHATSAPP_BASE}?text=${encodeURIComponent(
    `Olá Gabriel! Acabei de receber a edição do vídeo "${order.title}" (${order.trackingCode}) pelo Estúdio de Edições da Yuuki, curti muito o resultado e quero conhecer os planos de contrato mensal para ${order.organizationName}!`
  )}`;

  return `
    <section id="studio-contract-cta" class="relative overflow-hidden rounded-3xl bg-white border-2 border-[#FF7314] shadow-xl shadow-orange-950/10 p-6 sm:p-8 space-y-6">
      <div class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#FF7314] via-[#FB923C] to-[#FF7314]"></div>
      <div class="absolute -right-12 -bottom-12 w-56 h-56 rounded-full bg-[#FFF5EE] blur-2xl opacity-90 pointer-events-none"></div>
      <img src="/logo-yuuki.png" alt="" aria-hidden="true"
           class="hidden md:block pointer-events-none select-none absolute right-6 top-6 w-32 opacity-[0.07] rotate-6" />

      <div class="relative z-10 max-w-3xl space-y-2.5">
        <span class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-extrabold uppercase tracking-wider">
          <span class="w-2 h-2 rounded-full bg-[#FF7314] animate-pulse shrink-0"></span>
          Condição Especial Pós-Entrega
        </span>
        <h3 class="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
          Curtiu o resultado deste vídeo? Feche um <span class="text-[#FF7314]">contrato mensal</span> e pague menos por edição!
        </h3>
        <p class="text-sm sm:text-base text-[#475569] leading-relaxed">
          Em vez de contratar edições avulsas toda vez que precisar postar, <strong>${escapeHtml(order.organizationName)}</strong> pode ter um plano mensal com a Yuuki — com produção recorrente de Reels, calendário editorial organizado e seu próprio acesso à <strong>Área do Cliente</strong>.
        </p>
      </div>

      <div class="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
          <p class="text-xs font-extrabold uppercase tracking-wider text-[#64748B]">Edição Avulsa (Freelance)</p>
          <ul class="space-y-1.5 text-xs sm:text-sm text-[#64748B]">
            <li>• Pagamento individual por cada vídeo editado</li>
            <li>• Sem planejamento mensal de pautas e calendário</li>
            <li>• Fila padrão por ordem de envio</li>
          </ul>
        </div>
        <div class="p-4 sm:p-5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <p class="text-xs font-extrabold uppercase tracking-wider text-[#FF7314]">Contrato Mensal Yuuki</p>
            <span class="px-2 py-0.5 rounded-full bg-[#FF7314] text-white text-[10px] font-extrabold">Mais vantajoso</span>
          </div>
          <ul class="space-y-1.5 text-xs sm:text-sm text-[#0F172A] font-medium">
            <li><strong class="text-[#FF7314]">✓</strong> Custo muito menor por vídeo editado no pacote mensal</li>
            <li><strong class="text-[#FF7314]">✓</strong> Acesso ao Portal Exclusivo (Calendário + Briefings + Ideias)</li>
            <li><strong class="text-[#FF7314]">✓</strong> Prioridade na edição, estratégia contínua e captação 4K (SP/GRU)</li>
          </ul>
        </div>
      </div>

      <div class="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <a href="${waContractMsg}" target="_blank" rel="noopener noreferrer"
           class="btn-shine inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#FF7314] hover:bg-[#E55F06] text-white font-display font-extrabold text-sm sm:text-base shadow-lg shadow-[#FF7314]/30 transition-all">
          <span>Quero fechar um contrato mensal com a Yuuki →</span>
        </a>
        <a href="/#simulador"
           class="inline-flex items-center justify-center px-5 py-4 rounded-2xl bg-white hover:bg-[#FFF5EE] border border-[#E2E8F0] hover:border-[#FFD7BA] text-[#0F172A] hover:text-[#FF7314] font-bold text-sm transition-colors">
          Simular retorno do plano mensal
        </a>
      </div>
    </section>
  `;
}

function renderActiveOrderDetail(order) {
  const st = STATUS_META[order.status] || STATUS_META.enviado;
  const isUnlocked = order.status === 'liberado' && (order.paymentStatus === 'pago' || order.paymentStatus === 'isento');
  const priceLabel = formatBrl(order.priceCents);
  const magicLink = state.activeAccessKey
    ? `${window.location.origin}/estudio?codigo=${encodeURIComponent(order.trackingCode)}&chave=${encodeURIComponent(state.activeAccessKey)}`
    : `${window.location.origin}/estudio?codigo=${encodeURIComponent(order.trackingCode)}`;

  return `
    <div class="space-y-6">
      ${
        order.isDemo
          ? `<div class="p-4 rounded-2xl bg-[#131316] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
               <div class="flex items-center gap-2">
                 <span class="w-2 h-2 rounded-full bg-[#FF7314] shrink-0"></span>
                 <span><strong>Modo Demonstração:</strong> veja abaixo exatamente como seu cliente recebe o vídeo final em HD + o CTA para fechar contrato mensal.</span>
               </div>
               <button type="button" data-studio-tab="new" class="px-3.5 py-2 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-xs font-bold cursor-pointer shrink-0">
                 Enviar um vídeo real →
               </button>
             </div>`
          : ''
      }

      <article class="bg-white rounded-3xl border ${isUnlocked ? 'border-emerald-300' : 'border-[#FFD7BA]'} shadow-sm p-5 sm:p-8 space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div class="space-y-2 min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-3 py-1 rounded-full bg-[#0F172A] text-white text-xs font-mono font-extrabold">${escapeHtml(order.trackingCode)}</span>
              <span class="px-3 py-1 rounded-full text-xs font-bold border ${st.cls}">${st.label}</span>
              <span class="px-2.5 py-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#475569]">${escapeHtml(FORMATS[order.format] || order.format)}</span>
            </div>
            <h2 class="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-snug break-words">${escapeHtml(order.title)}</h2>
            <p class="text-xs sm:text-sm text-[#64748B]">
              <strong>${escapeHtml(order.organizationName)}</strong> &bull; Responsável: ${escapeHtml(order.contactName)}
              ${order.desiredDate ? ` &bull; Prazo: <strong>${escapeHtml(formatDateBr(order.desiredDate))}</strong>` : ''}
            </p>
          </div>

          <div class="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
            <div class="p-3 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-right">
              <p class="text-[10px] font-extrabold uppercase tracking-wider text-[#9A3412]">Investimento</p>
              <p class="font-display text-xl font-extrabold text-[#FF7314]">${escapeHtml(priceLabel)}</p>
            </div>
            ${
              !order.isDemo
                ? `<div class="flex items-center gap-1.5">
                     <button type="button" id="btn-refresh-order" class="px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] text-xs font-bold text-[#475569] hover:text-[#FF7314] cursor-pointer">↻ Atualizar</button>
                     <button type="button" id="btn-copy-order-link" data-link="${escapeHtml(magicLink)}" class="px-3 py-1.5 rounded-xl bg-[#FFF5EE] border border-[#FFD7BA] text-xs font-bold text-[#C2410C] hover:bg-[#FF7314] hover:text-white cursor-pointer">Copiar link</button>
                   </div>`
                : ''
            }
          </div>
        </div>

        ${renderOrderTimeline(order.status)}

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div class="lg:col-span-6 space-y-3">
            <div class="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
              <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">Mini-briefing enviado</p>
              <p class="text-xs sm:text-sm text-[#0F172A] leading-relaxed whitespace-pre-line">${escapeHtml(order.briefingNotes)}</p>
              <p class="text-[11px] text-[#64748B] pt-1">
                Estilo: <strong>${escapeHtml(STYLES[order.editStyle] || order.editStyle)}</strong>
                ${order.captionsRequested ? ' • Com legendas' : ''}
                ${order.musicPreference ? ` • Música/Ref: ${escapeHtml(order.musicPreference)}` : ''}
              </p>
            </div>

            ${
              order.adminNotes
                ? `<div class="p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-xs sm:text-sm text-[#0F172A]">
                     <span class="font-extrabold text-[#C2410C]">Mensagem da Yuuki:</span> ${escapeHtml(order.adminNotes)}
                   </div>`
                : ''
            }
          </div>

          <div class="lg:col-span-6">
            ${
              isUnlocked
                ? `<div class="h-full p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col justify-between gap-4">
                     <div class="space-y-1.5">
                       <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-wider">✓ Pagamento Confirmado — Liberado em HD</span>
                       <h3 class="font-display text-lg font-extrabold text-emerald-950">Seu vídeo final editado está pronto!</h3>
                       <p class="text-xs sm:text-sm text-emerald-900">Assista abaixo ou baixe o arquivo final em alta qualidade sem marca d'água.</p>
                       ${order.finalFileName ? `<p class="text-xs font-bold text-emerald-950 pt-1 break-all">${escapeHtml(order.finalFileName)}${order.finalSizeBytes ? ` • ${formatBytes(order.finalSizeBytes)}` : ''}</p>` : ''}
                     </div>
                     <div class="space-y-2">
                       ${
                         order.isDemo
                           ? `<div class="p-3 rounded-xl bg-white border border-emerald-200 text-xs font-semibold text-emerald-800">No pedido real, os botões abaixo reproduzem e baixam o arquivo final em HD liberado pelo servidor.</div>`
                           : `${
                               order.hasFinalVideo && order.finalSourceType === 'upload'
                                 ? `<button type="button" data-studio-play="final" class="w-full py-2.5 px-4 rounded-xl bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-950 text-xs sm:text-sm font-bold cursor-pointer">▶ Assistir Vídeo Final em HD</button>`
                                 : ''
                             }
                              ${
                                order.hasFinalVideo
                                  ? `<button type="button" data-studio-download="final" class="btn-shine w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold shadow-md cursor-pointer">↓ Baixar Vídeo Final em HD</button>`
                                  : `<p class="text-xs font-semibold text-emerald-900 bg-white/80 p-3 rounded-xl border border-emerald-200">Pagamento confirmado! A equipe Yuuki está subindo o arquivo final.</p>`
                              }`
                       }
                     </div>
                   </div>`
                : order.status === 'pagamento_em_analise'
                  ? `<div class="h-full p-5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col justify-between gap-4">
                       <div class="space-y-1.5">
                         <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-extrabold uppercase tracking-wider">⏳ Comprovante recebido</span>
                         <h3 class="font-display text-lg font-extrabold text-amber-950">Confirmando seu pagamento...</h3>
                         <p class="text-xs sm:text-sm text-amber-900">Assim que o Gabriel confirmar o Pix de <strong>${escapeHtml(priceLabel)}</strong>, esta tela libera automaticamente o download em HD.</p>
                         ${order.receiptNote ? `<p class="text-xs bg-white/80 p-2.5 rounded-xl border border-amber-200 text-[#0F172A]">${escapeHtml(order.receiptNote)}</p>` : ''}
                       </div>
                       <div class="space-y-2">
                         ${order.hasPreviewVideo ? `<button type="button" data-studio-play="preview" class="w-full py-2.5 px-4 rounded-xl bg-white border border-amber-300 text-xs sm:text-sm font-bold text-[#0F172A] cursor-pointer">▶ Assistir prévia com marca d'água</button>` : ''}
                         <a href="${WHATSAPP_BASE}?text=${encodeURIComponent(`Olá Gabriel! Acabei de enviar o comprovante do pedido ${order.trackingCode} (${order.title}) no Estúdio de Edições.`)}" target="_blank" rel="noopener noreferrer"
                           class="block w-full text-center py-2.5 px-4 rounded-xl bg-white border border-emerald-200 text-emerald-800 text-xs font-bold hover:bg-emerald-50">
                           Avisar no WhatsApp da Yuuki →
                         </a>
                       </div>
                     </div>`
                  : order.status === 'aguardando_pagamento'
                    ? `<div class="h-full p-5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] flex flex-col justify-between gap-4">
                         <div class="space-y-1.5">
                           <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FF7314] text-white text-[10px] font-extrabold uppercase tracking-wider">🔒 Edição Pronta — Pague para Liberar</span>
                           <h3 class="font-display text-lg font-extrabold text-[#0F172A]">Seu vídeo editado está pronto!</h3>
                           <p class="text-xs sm:text-sm text-[#475569]">Confira a prévia e realize o pagamento de <strong class="text-[#FF7314]">${escapeHtml(priceLabel)}</strong> via Pix para liberar o download em HD sem marca d'água.</p>
                         </div>
                         <div class="space-y-2">
                           ${order.hasPreviewVideo ? `<button type="button" data-studio-play="preview" class="w-full py-2.5 px-4 rounded-xl bg-white border border-[#FFD7BA] hover:border-[#FF7314] text-[#0F172A] hover:text-[#FF7314] text-xs sm:text-sm font-bold cursor-pointer">▶ Assistir Prévia (com marca d'água)</button>` : ''}
                           <button type="button" id="btn-open-checkout" class="btn-shine w-full py-3.5 px-4 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-sm font-extrabold shadow-md shadow-[#FF7314]/25 cursor-pointer">
                             Pagar ${escapeHtml(priceLabel)} no Pix e Liberar HD
                           </button>
                         </div>
                       </div>`
                    : `<div class="h-full p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col justify-between gap-4">
                         <div class="space-y-1.5">
                           <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[#475569] text-[10px] font-extrabold uppercase tracking-wider">
                             ${order.status === 'em_edicao' ? '🎬 Em edição pela Yuuki' : '📥 Pedido recebido'}
                           </span>
                           <h3 class="font-display text-lg font-extrabold text-[#0F172A]">
                             ${order.status === 'em_edicao' ? 'Estamos editando seu vídeo!' : 'Recebemos seu vídeo bruto!'}
                           </h3>
                           <p class="text-xs sm:text-sm text-[#64748B]">Guarde seu código <strong class="font-mono text-[#0F172A]">${escapeHtml(order.trackingCode)}</strong>. Assim que a edição finalizar, avisaremos no seu WhatsApp e a prévia + Pix aparecerão aqui.</p>
                         </div>
                         <div class="p-3 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-between text-xs">
                           <span class="text-[#64748B]">Arquivo final HD</span>
                           <span class="font-bold text-[#94A3B8]">🔒 Liberado após edição e Pix</span>
                         </div>
                       </div>`
            }
          </div>
        </div>
      </article>

      ${isUnlocked ? renderMonthlyContractUpsellCard(order) : ''}
    </div>
  `;
}

// ========================
// MODALS (PLAYER & PIX CHECKOUT)
// ========================

async function openVideoPlayer(kind) {
  const order = state.activeOrder;
  if (!order || order.isDemo) return;
  try {
    const res = await apiJson(`/api/studio/orders/${encodeURIComponent(order.id)}/access-token`, {
      method: 'POST',
      body: JSON.stringify({ kind, download: false }),
    });
    if (res.sourceType === 'link' && res.externalUrl) {
      window.open(res.externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    const root = document.getElementById('modal-root');
    if (!root) return;
    document.body.style.overflow = 'hidden';
    const isLocked = kind === 'preview';

    root.innerHTML = `
      <div class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-3xl p-4 sm:p-6 my-auto space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div>
              <span class="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                isLocked ? 'bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314]' : 'bg-emerald-50 border border-emerald-200 text-emerald-700'
              }">${isLocked ? '🔒 Prévia Protegida' : '✓ Vídeo Final em HD'}</span>
              <h3 class="mt-1 font-display text-lg font-extrabold text-[#0F172A]">${escapeHtml(order.title)}</h3>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer">✕</button>
          </div>
          <div class="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video flex items-center justify-center select-none" oncontextmenu="return false">
            <video id="studio-player" src="${escapeHtml(res.url)}" controls ${
              isLocked ? 'controlsList="nodownload noplaybackrate" disablePictureInPicture' : ''
            } playsinline class="w-full h-full max-h-[65vh] object-contain"></video>
            ${
              isLocked
                ? `<div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-hidden">
                     <div class="rotate-[-22deg] text-center space-y-3 opacity-50">
                       <p class="font-display text-xl sm:text-3xl font-extrabold tracking-widest text-white">PRÉVIA YUUKI</p>
                       <p class="text-xs font-bold uppercase tracking-wider text-[#FF7314] bg-black/55 px-4 py-1 rounded-full">Liberado em HD após pagamento</p>
                     </div>
                   </div>`
                : ''
            }
          </div>
          ${
            isLocked
              ? `<div class="p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                   <p class="text-xs text-[#0F172A]">Prévia com marca d'água (até 15s). Pague via Pix para liberar o vídeo completo em HD.</p>
                   <button type="button" id="btn-player-pay" class="px-4 py-2 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-xs font-extrabold cursor-pointer shrink-0">Pagar e Liberar HD →</button>
                 </div>`
              : `<div class="flex justify-end">
                   <button type="button" id="btn-player-dl" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold cursor-pointer">↓ Baixar Vídeo em HD</button>
                 </div>`
          }
        </div>
      </div>
    `;

    root.querySelector('[data-modal-backdrop]')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget || e.target.closest('[data-close-modal]')) closeModal();
    });

    if (isLocked) {
      const vid = root.querySelector('#studio-player');
      vid?.addEventListener('timeupdate', () => {
        if (vid.duration > 18 && vid.currentTime > 15) {
          vid.pause();
          vid.currentTime = 0;
          showToast('Prévia limitada a 15s. Pague via Pix para liberar o vídeo completo em HD!', 'info');
        }
      });
      root.querySelector('#btn-player-pay')?.addEventListener('click', () => {
        closeModal();
        openCheckoutModal();
      });
    } else {
      root.querySelector('#btn-player-dl')?.addEventListener('click', () => triggerDownload(kind));
    }
  } catch (err) {
    showToast(err?.message || 'Erro ao abrir player.', 'error');
  }
}

async function triggerDownload(kind) {
  const order = state.activeOrder;
  if (!order || order.isDemo) return;
  try {
    const res = await apiJson(`/api/studio/orders/${encodeURIComponent(order.id)}/access-token`, {
      method: 'POST',
      body: JSON.stringify({ kind, download: true }),
    });
    if (res.sourceType === 'link' && res.externalUrl) {
      window.open(res.externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    const a = document.createElement('a');
    a.href = res.url;
    a.download = res.fileName || 'video-yuuki-hd.mp4';
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('Download em HD iniciado!');
  } catch (err) {
    showToast(err?.message || 'Não foi possível baixar agora.', 'error');
  }
}

async function openCheckoutModal() {
  const order = state.activeOrder;
  if (!order || order.isDemo) return;
  const root = document.getElementById('modal-root');
  if (!root) return;
  document.body.style.overflow = 'hidden';

  root.innerHTML = `
    <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4" data-modal-backdrop>
      <div class="bg-white rounded-3xl border border-[#FFD7BA] p-8 text-center space-y-3 max-w-sm w-full">
        <div class="w-8 h-8 mx-auto rounded-full border-2 border-[#FF7314] border-t-transparent animate-spin"></div>
        <p class="text-sm font-bold text-[#0F172A]">Gerando QR Code Pix...</p>
      </div>
    </div>
  `;

  try {
    const info = await apiJson(`/api/studio/orders/${encodeURIComponent(order.id)}/payment-info`, { method: 'GET' });
    let receiptFile = null;

    root.innerHTML = `
      <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-lg p-5 sm:p-7 my-auto space-y-4 max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
            <div>
              <span class="inline-flex px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] font-extrabold uppercase tracking-wider">Pagamento Pix — Liberação em HD</span>
              <h2 class="mt-1.5 font-display text-lg sm:text-xl font-extrabold text-[#0F172A]">${escapeHtml(order.title)}</h2>
              <p class="text-xs text-[#64748B] mt-0.5">Valor: <strong class="text-[#FF7314] text-sm">${escapeHtml(formatBrl(info.priceCents))}</strong> &bull; Pedido <span class="font-mono">${escapeHtml(order.trackingCode)}</span></p>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer shrink-0">✕</button>
          </div>

          ${
            info.pixPayload
              ? `<div class="p-4 rounded-2xl bg-[#FFF5EE]/70 border border-[#FFD7BA] space-y-3 text-center">
                   <p class="text-xs font-extrabold uppercase tracking-wider text-[#9A3412]">Escaneie o QR Code ou copie o código Pix</p>
                   ${info.pixQrSvg ? `<div class="mx-auto w-44 h-44 bg-white p-2 rounded-2xl border border-[#FFD7BA] flex items-center justify-center [&>svg]:w-full [&>svg]:h-full">${info.pixQrSvg}</div>` : ''}
                   <p class="text-[11px] text-[#475569]">Favorecido: <strong>${escapeHtml(info.merchantName)}</strong> &bull; Chave: <strong>${escapeHtml(info.pixKey)}</strong></p>
                   <button type="button" id="btn-copy-pix" class="btn-shine w-full py-2.5 px-4 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer">
                     Copiar código Pix (Copia e Cola)
                   </button>
                 </div>`
              : ''
          }

          ${
            info.paymentLink
              ? `<a href="${escapeHtml(info.paymentLink)}" target="_blank" rel="noopener noreferrer"
                   class="block w-full text-center py-3 px-4 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold">
                   Pagar com Cartão / Link Externo ↗
                 </a>`
              : ''
          }

          <form id="form-studio-proof" class="pt-3 border-t border-[#E2E8F0] space-y-3">
            <p class="text-xs font-extrabold text-[#0F172A]">Já realizou o pagamento? Envie o comprovante:</p>
            <label class="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#F8FAFC] border border-dashed border-[#CBD5E1] hover:border-[#FF7314] cursor-pointer text-xs">
              <input id="input-studio-receipt" type="file" accept="image/png,image/jpeg,image/webp,application/pdf" class="hidden" />
              <span id="studio-receipt-label" class="font-semibold text-[#475569] truncate">📎 Anexar print ou PDF do comprovante (opcional)</span>
              <span class="px-2.5 py-1 rounded-lg bg-white border border-[#E2E8F0] text-[#0F172A] font-bold shrink-0">Escolher</span>
            </label>
            <input name="receiptNote" type="text" maxlength="500" placeholder="Observação opcional (ex: Pix feito às 14h20)"
              class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            <button id="btn-submit-proof" type="submit" class="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer">
              ✓ Já fiz o pagamento — Enviar p/ Liberação
            </button>
          </form>

          ${
            info.sandboxInstantPayEnabled
              ? `<div class="pt-3 border-t border-dashed border-[#FFD7BA] space-y-1.5">
                   <p class="text-[11px] font-bold text-[#9A3412] text-center">Ambiente de Testes (plataforma-teste)</p>
                   <button type="button" id="btn-studio-sandbox-pay" class="w-full py-2.5 px-4 rounded-xl bg-[#FFF5EE] hover:bg-[#FF7314] hover:text-white border border-[#FFD7BA] text-[#C2410C] text-xs font-extrabold transition-colors cursor-pointer">
                     ⚡ Simular pagamento aprovado agora (Teste instantâneo)
                   </button>
                 </div>`
              : ''
          }
        </div>
      </div>
    `;

    root.querySelector('[data-modal-backdrop]')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget || e.target.closest('[data-close-modal]')) closeModal();
    });
    root.querySelector('#btn-copy-pix')?.addEventListener('click', () => copyText(info.pixPayload, 'Código Pix copiado!'));
    root.querySelector('#input-studio-receipt')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      if (f.size > MAX_RECEIPT_SIZE_BYTES) {
        showToast('Comprovante deve ter até 5 MB.', 'error');
        return;
      }
      receiptFile = f;
      root.querySelector('#studio-receipt-label').textContent = `✓ ${f.name} (${formatBytes(f.size)})`;
    });

    root.querySelector('#form-studio-proof')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const btn = root.querySelector('#btn-submit-proof');
      btn.disabled = true;
      btn.textContent = 'Enviando comprovante...';
      try {
        if (receiptFile) {
          await uploadChunks({ orderId: order.id, kind: 'receipt', file: receiptFile });
        }
        const res = await apiJson(`/api/studio/orders/${encodeURIComponent(order.id)}/submit-payment-proof`, {
          method: 'POST',
          body: JSON.stringify({ receiptNote: String(fd.get('receiptNote') || '').trim() }),
        });
        state.activeOrder = res.order;
        showToast('Comprovante enviado! Assim que o Gabriel confirmar, seu vídeo libera em HD.');
        closeModal();
        render();
      } catch (err) {
        showToast(err?.message || 'Erro ao enviar comprovante.', 'error');
        btn.disabled = false;
        btn.textContent = '✓ Já fiz o pagamento — Enviar p/ Liberação';
      }
    });

    root.querySelector('#btn-studio-sandbox-pay')?.addEventListener('click', async () => {
      try {
        const res = await apiJson(`/api/studio/orders/${encodeURIComponent(order.id)}/sandbox-pay`, {
          method: 'POST',
          body: JSON.stringify({}),
        });
        state.activeOrder = res.order;
        showToast('Pagamento de teste confirmado! Vídeo final em HD liberado agora!');
        closeModal();
        render();
      } catch (err) {
        showToast(err?.message || 'Erro no pagamento de teste.', 'error');
      }
    });
  } catch (err) {
    showToast(err?.message || 'Erro ao abrir pagamento.', 'error');
    closeModal();
  }
}

// ========================
// MAIN RENDER & WIRING
// ========================

function render() {
  const root = document.getElementById('studio-root');
  if (!root) return;

  root.innerHTML = `
    ${renderHeader()}
    ${renderHero()}
    <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div class="flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-3">
        <button type="button" data-studio-tab="new"
          class="px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition-colors ${
            state.tab === 'new'
              ? 'bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25'
              : 'bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]'
          }">
          ↑ Enviar Vídeo Avulso
        </button>
        <button type="button" data-studio-tab="track"
          class="px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer flex items-center gap-2 transition-colors ${
            state.tab === 'track'
              ? 'bg-[#FF7314] text-white shadow-sm shadow-[#FF7314]/25'
              : 'bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]'
          }">
          <span>Acompanhar Pedido / Pagar / Baixar</span>
          ${state.savedOrders.length > 0 ? `<span class="px-1.5 py-0.5 rounded-full text-[11px] font-extrabold ${state.tab === 'track' ? 'bg-white text-[#FF7314]' : 'bg-[#FFF5EE] text-[#FF7314]'}">${state.savedOrders.length}</span>` : ''}
        </button>
      </div>

      ${state.tab === 'new' ? renderNewOrderForm() : renderTrackLookupAndOrder()}
    </main>

    <footer class="border-t border-[#E2E8F0] bg-white mt-12">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B]">
        <p>&copy; ${new Date().getFullYear()} Yuuki | Marketing Educacional &bull; Estúdio de Edições &bull; CNPJ: 65.564.010/0001-03</p>
        <div class="flex items-center gap-4 font-semibold">
          <a href="/" class="hover:text-[#FF7314]">Site Principal</a>
          <a href="/login" class="text-[#FF7314] hover:text-[#E55F06]">Área do Cliente (Contratos Mensais)</a>
        </div>
      </div>
    </footer>
  `;

  wireEvents();
}

async function performLookup({ trackingCode, accessKey = '', contactVerify = '' }) {
  state.lookupLoading = true;
  state.lookupError = '';
  render();
  try {
    const res = await apiJson('/api/studio/lookup', {
      method: 'POST',
      body: JSON.stringify({ trackingCode, accessKey, contactVerify }),
    });
    state.activeOrder = res.order;
    state.activeSessionToken = res.sessionToken || '';
    if (accessKey) state.activeAccessKey = accessKey;
    state.tab = 'track';
    saveOrderToLocal({
      id: res.order.id,
      trackingCode: res.order.trackingCode,
      accessKey: accessKey || state.activeAccessKey,
      title: res.order.title,
      organizationName: res.order.organizationName,
    });
  } catch (err) {
    state.lookupError = err?.message || 'Pedido não encontrado.';
  } finally {
    state.lookupLoading = false;
    render();
  }
}

async function refreshActiveOrder() {
  if (!state.activeOrder || state.activeOrder.isDemo) return;
  try {
    const res = await apiJson(`/api/studio/orders/${encodeURIComponent(state.activeOrder.id)}`, { method: 'GET' });
    state.activeOrder = res.order;
    showToast('Status atualizado!');
    render();
  } catch (err) {
    showToast(err?.message || 'Não foi possível atualizar agora.', 'error');
  }
}

function wireEvents() {
  document.getElementById('btn-mobile-menu')?.addEventListener('click', () => {
    state.mobileMenuOpen = !state.mobileMenuOpen;
    render();
  });

  document.querySelectorAll('[data-studio-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tab = btn.dataset.studioTab;
      state.lookupError = '';
      render();
    });
  });

  document.querySelectorAll('[data-action="open-demo-delivery"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeOrder = DEMO_DELIVERED_ORDER;
      state.tab = 'track';
      state.lookupError = '';
      render();
      document.getElementById('studio-contract-cta')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  document.querySelectorAll('[data-source-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.sourceMode = btn.dataset.sourceMode;
      render();
    });
  });

  const waInput = document.getElementById('st-wa');
  waInput?.addEventListener('input', (e) => {
    e.target.value = formatWhatsApp(e.target.value);
  });

  const fileInput = document.getElementById('input-studio-file');
  const fileMeta = document.getElementById('studio-file-meta');
  const onFilePicked = async (file) => {
    if (!file) return;
    if (file.size > MAX_VIDEO_SIZE_BYTES) {
      showToast('Esse arquivo passa de 25 MB. Troque para a aba "Link Drive / WeTransfer (4K+)"!', 'error');
      return;
    }
    state.selectedFile = file;
    state.detectedDuration = await detectVideoDuration(file);
    if (fileMeta) {
      fileMeta.textContent = `✓ ${file.name} (${formatBytes(file.size)}${state.detectedDuration ? ` • ${formatDuration(state.detectedDuration)}` : ''})`;
      fileMeta.classList.remove('hidden');
    }
  };
  fileInput?.addEventListener('change', (e) => onFilePicked(e.target.files?.[0]));

  const dropzone = document.getElementById('studio-dropzone');
  dropzone?.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('border-[#FF7314]');
  });
  dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('border-[#FF7314]'));
  dropzone?.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('border-[#FF7314]');
    onFilePicked(e.dataTransfer?.files?.[0]);
  });

  document.getElementById('form-studio-order')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (state.sourceMode === 'upload' && !state.selectedFile) {
      showToast('Selecione um arquivo de vídeo para enviar (ou escolha a aba de Link).', 'error');
      return;
    }

    const submitBtn = document.getElementById('btn-submit-studio');
    const progBox = document.getElementById('studio-progress-box');
    const progLabel = document.getElementById('studio-progress-label');
    const progPct = document.getElementById('studio-progress-pct');
    const progBar = document.getElementById('studio-progress-bar');

    state.submitting = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando pedido...';
    }

    try {
      const created = await apiJson('/api/studio/orders', {
        method: 'POST',
        body: JSON.stringify({
          organizationName: String(fd.get('organizationName') || '').trim(),
          contactName: String(fd.get('contactName') || '').trim(),
          segment: String(fd.get('segment') || 'Escola / Colégio'),
          whatsapp: String(fd.get('whatsapp') || '').trim(),
          email: String(fd.get('email') || '').trim(),
          title: String(fd.get('title') || '').trim(),
          objective: String(fd.get('objective') || 'autoridade'),
          format: String(fd.get('format') || 'reels'),
          editStyle: String(fd.get('editStyle') || 'dinamico'),
          briefingNotes: String(fd.get('briefingNotes') || '').trim(),
          musicPreference: String(fd.get('musicPreference') || '').trim(),
          desiredDate: String(fd.get('desiredDate') || '').trim(),
          urgency: String(fd.get('urgency') || 'normal'),
          captionsRequested: fd.get('captionsRequested') === 'on',
          rawSourceType: state.sourceMode,
          rawExternalUrl: state.sourceMode === 'link' ? String(fd.get('rawExternalUrl') || '').trim() : '',
          rawFileName: state.selectedFile ? state.selectedFile.name : '',
          rawMimeType: state.selectedFile ? state.selectedFile.type || 'video/mp4' : '',
          rawSizeBytes: state.selectedFile ? state.selectedFile.size : 0,
          rawDurationSec: state.detectedDuration,
        }),
      });

      state.activeSessionToken = created.sessionToken || '';
      state.activeAccessKey = created.accessKey || '';
      let finalOrder = created.order;

      if (state.sourceMode === 'upload' && state.selectedFile) {
        progBox?.classList.remove('hidden');
        const completed = await uploadChunks({
          orderId: created.id,
          kind: 'raw',
          file: state.selectedFile,
          onProgress: (pct, cur, total) => {
            if (progLabel) progLabel.textContent = `Subindo vídeo bruto (${cur}/${total})...`;
            if (progPct) progPct.textContent = `${pct}%`;
            if (progBar) progBar.style.width = `${pct}%`;
          },
        });
        if (completed.order) finalOrder = completed.order;
      }

      state.activeOrder = finalOrder;
      state.selectedFile = null;
      state.detectedDuration = 0;
      state.tab = 'track';

      saveOrderToLocal({
        id: created.id,
        trackingCode: created.trackingCode,
        accessKey: created.accessKey,
        title: finalOrder.title,
        organizationName: finalOrder.organizationName,
      });

      const nextUrl = `/estudio?codigo=${encodeURIComponent(created.trackingCode)}&chave=${encodeURIComponent(created.accessKey)}`;
      window.history.replaceState({}, '', nextUrl);
      showToast(`Vídeo enviado! Código do pedido: ${created.trackingCode}`);
    } catch (err) {
      showToast(err?.message || 'Erro ao enviar vídeo.', 'error');
    } finally {
      state.submitting = false;
      render();
    }
  });

  document.getElementById('form-studio-lookup')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await performLookup({
      trackingCode: String(fd.get('trackingCode') || '').trim(),
      contactVerify: String(fd.get('contactVerify') || '').trim(),
    });
  });

  document.querySelectorAll('[data-open-saved]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = btn.dataset.openSaved;
      const saved = state.savedOrders.find((o) => o.trackingCode === code);
      if (saved?.accessKey) {
        await performLookup({ trackingCode: saved.trackingCode, accessKey: saved.accessKey });
      } else {
        const input = document.getElementById('lk-code');
        if (input) {
          input.value = code;
          input.focus();
        }
      }
    });
  });

  document.getElementById('btn-refresh-order')?.addEventListener('click', refreshActiveOrder);
  document.getElementById('btn-copy-order-link')?.addEventListener('click', (e) => {
    copyText(e.currentTarget.dataset.link || window.location.href, 'Link de acompanhamento copiado!');
  });
  document.getElementById('btn-open-checkout')?.addEventListener('click', openCheckoutModal);
  document.querySelectorAll('[data-studio-play]').forEach((btn) => {
    btn.addEventListener('click', () => openVideoPlayer(btn.dataset.studioPlay));
  });
  document.querySelectorAll('[data-studio-download]').forEach((btn) => {
    btn.addEventListener('click', () => triggerDownload(btn.dataset.studioDownload));
  });
}

// ========================
// BOOTSTRAP
// ========================

async function init() {
  render();
  try {
    const cfg = await fetch('/api/studio/public-config').then((r) => r.json());
    if (cfg && cfg.ok) {
      state.publicConfig = cfg;
      render();
    }
  } catch {
    // keep default prices
  }

  const params = new URLSearchParams(window.location.search);
  const code = params.get('codigo') || params.get('pedido') || '';
  const key = params.get('chave') || '';
  if (params.get('demo') === '1') {
    state.activeOrder = DEMO_DELIVERED_ORDER;
    state.tab = 'track';
    render();
    return;
  }
  if (code && key) {
    await performLookup({ trackingCode: code, accessKey: key });
  } else if (code) {
    state.tab = 'track';
    render();
    const input = document.getElementById('lk-code');
    if (input) input.value = code;
  }
}

init();
