// Yuuki Video Studio & Payment-Gated Delivery Module (Client + Admin)

const CHUNK_SIZE_BYTES = 550 * 1024; // 550 KB chunks (safely under 700 KB server limit & 1 MiB Firestore doc limit)
const MAX_VIDEO_SIZE_BYTES = 25 * 1024 * 1024;
const MAX_RECEIPT_SIZE_BYTES = 5 * 1024 * 1024;

export const VIDEO_ORDER_STATUS = {
  enviado: {
    label: 'Vídeo bruto enviado',
    step: 1,
    cls: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  em_edicao: {
    label: 'Em edição pela Yuuki',
    step: 2,
    cls: 'bg-violet-50 text-violet-800 border-violet-200',
  },
  aguardando_pagamento: {
    label: 'Aguardando pagamento',
    step: 3,
    cls: 'bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]',
  },
  pagamento_em_analise: {
    label: 'Pagamento em análise',
    step: 3,
    cls: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  liberado: {
    label: 'Liberado p/ download',
    step: 4,
    cls: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  cancelado: {
    label: 'Cancelado',
    step: 0,
    cls: 'bg-slate-100 text-slate-600 border-slate-200',
  },
};

export const PAYMENT_STATUS_META = {
  pendente: { label: 'Pagamento pendente', cls: 'bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]' },
  aguardando_confirmacao: { label: 'Comprovante enviado', cls: 'bg-amber-50 text-amber-800 border-amber-200' },
  pago: { label: 'Pago', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  isento: { label: 'Cortesia / Isento', cls: 'bg-teal-50 text-teal-700 border-teal-200' },
};

export const VIDEO_OBJECTIVES = {
  matriculas: 'Captação de Matrículas',
  autoridade: 'Autoridade & Posicionamento',
  evento: 'Evento / Feira Escolar',
  institucional: 'Institucional / Tour',
  aula: 'Aula / Dica Rápida',
};

export const VIDEO_FORMATS = {
  reels: 'Reels / TikTok (9:16)',
  youtube: 'YouTube / Horizontal (16:9)',
  stories: 'Stories (9:16)',
  ads: 'Criativo p/ Anúncio',
};

export const VIDEO_STYLES = {
  dinamico: 'Dinâmico c/ legendas',
  cinematografico: 'Cinematográfico',
  direto: 'Direto ao ponto',
  trend: 'Trend / Viral',
};

export const VIDEO_URGENCIES = {
  normal: { label: 'Normal', cls: 'bg-slate-100 text-slate-700 border-slate-200' },
  alta: { label: 'Alta prioridade', cls: 'bg-amber-50 text-amber-800 border-amber-200' },
  urgente: { label: 'Urgente', cls: 'bg-red-50 text-red-700 border-red-200' },
};

export const PREVIEW_VIDEO_ORDERS = [
  {
    id: 'prev-vid-1',
    clientId: 'preview-colegio-canada',
    clientName: 'Colégio Canadá',
    clientEmail: 'colegio-canada@clientes.yuukimarketing.com',
    title: 'Reel — Tour Laboratório de Ciências (Matrículas)',
    objective: 'matriculas',
    format: 'reels',
    editStyle: 'dinamico',
    briefingNotes: 'Destacar o experimento dos alunos do 9º ano nos primeiros 3 segundos, colocar legenda dinâmica e encerrar com CTA para agendar visita.',
    captionsRequested: true,
    musicPreference: 'Trilha moderna e animada',
    desiredDate: '2027-01-08',
    urgency: 'alta',
    rawSourceType: 'upload',
    rawFileName: 'IMG_4821_laboratorio.mp4',
    rawMimeType: 'video/mp4',
    rawSizeBytes: 14200000,
    rawChunkCount: 26,
    rawUploadComplete: true,
    rawDurationSec: 47,
    rawExternalUrl: '',
    hasFinalVideo: true,
    finalSourceType: 'upload',
    finalFileName: 'ColegioCanada_Lab_Final_HD.mp4',
    finalMimeType: 'video/mp4',
    finalSizeBytes: 11800000,
    finalChunkCount: 22,
    hasPreviewVideo: true,
    adminNotes: 'Edição pronta com correção de cor, legendas dinâmicas e gancho de abertura! Assim que confirmar o Pix, o download em HD libera automaticamente.',
    status: 'aguardando_pagamento',
    priceCents: 18000,
    paymentStatus: 'pendente',
    paymentMethod: 'pix',
    paymentLink: '',
    pixTxId: 'YUUKICANA01',
    receiptNote: '',
    hasReceiptFile: false,
  },
  {
    id: 'prev-vid-2',
    clientId: 'preview-poliedro-guarulhos',
    clientName: 'Curso Poliedro Guarulhos',
    clientEmail: 'curso-poliedro-guarulhos@clientes.yuukimarketing.com',
    title: 'Depoimento Aprovado Medicina USP',
    objective: 'autoridade',
    format: 'reels',
    editStyle: 'cinematografico',
    briefingNotes: 'Cortar pausas longas da fala do ex-aluno e inserir lower-third com nome e faculdade aprovada.',
    captionsRequested: true,
    musicPreference: 'Inspiracional suave',
    desiredDate: '2027-01-10',
    urgency: 'normal',
    rawSourceType: 'link',
    rawFileName: '',
    rawMimeType: '',
    rawSizeBytes: 0,
    rawChunkCount: 0,
    rawUploadComplete: true,
    rawDurationSec: 92,
    rawExternalUrl: 'https://drive.google.com',
    hasFinalVideo: true,
    finalSourceType: 'link',
    finalFileName: 'Poliedro_AprovadoUSP_4K.mp4',
    finalMimeType: 'video/mp4',
    finalSizeBytes: 0,
    finalChunkCount: 0,
    hasPreviewVideo: false,
    adminNotes: 'Vídeo final renderizado em 4K com tratamento de áudio!',
    status: 'pagamento_em_analise',
    priceCents: 22000,
    paymentStatus: 'aguardando_confirmacao',
    paymentMethod: 'pix',
    paymentLink: '',
    pixTxId: 'YUUKIPOLI02',
    receiptNote: 'Pix enviado via Itaú às 14:32 — comprovante anexado.',
    hasReceiptFile: false,
  },
  {
    id: 'prev-vid-3',
    clientId: 'preview-colegio-canada',
    clientName: 'Colégio Canadá',
    clientEmail: 'colegio-canada@clientes.yuukimarketing.com',
    title: 'Convite Feira Cultural & Robótica',
    objective: 'evento',
    format: 'stories',
    editStyle: 'direto',
    briefingNotes: 'Vídeo curto da coordenação convidando as famílias para sábado às 9h.',
    captionsRequested: true,
    musicPreference: '',
    desiredDate: '2027-01-05',
    urgency: 'normal',
    rawSourceType: 'upload',
    rawFileName: 'convite_feira.mp4',
    rawMimeType: 'video/mp4',
    rawSizeBytes: 8400000,
    rawChunkCount: 16,
    rawUploadComplete: true,
    rawDurationSec: 28,
    rawExternalUrl: '',
    hasFinalVideo: true,
    finalSourceType: 'upload',
    finalFileName: 'ColegioCanada_FeiraCultural_Final.mp4',
    finalMimeType: 'video/mp4',
    finalSizeBytes: 7900000,
    finalChunkCount: 15,
    hasPreviewVideo: true,
    adminNotes: 'Liberado! Já está no formato ideal para Stories e Reels.',
    status: 'liberado',
    priceCents: 15000,
    paymentStatus: 'pago',
    paymentMethod: 'pix',
    paymentLink: '',
    pixTxId: 'YUUKICANA03',
    receiptNote: 'Pix confirmado.',
    hasReceiptFile: false,
  },
];

export function formatBrl(cents) {
  const value = Number(cents || 0) / 100;
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function parseBrlToCents(raw) {
  const cleaned = String(raw ?? '')
    .replace(/[R$\s]/g, '')
    .replace(/\./g, '')
    .replace(',', '.');
  const num = Number(cleaned);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.min(10000000, Math.round(num * 100));
}

export function formatBytes(bytes) {
  const n = Number(bytes || 0);
  if (!n) return '';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatDuration(sec) {
  const total = Math.max(0, Math.round(Number(sec || 0)));
  if (!total) return '';
  const m = Math.floor(total / 60);
  const s = total % 60;
  return m > 0 ? `${m}m ${String(s).padStart(2, '0')}s` : `${s}s`;
}

function renderOrderTimeline(status) {
  const step = (VIDEO_ORDER_STATUS[status] || VIDEO_ORDER_STATUS.enviado).step;
  const labels = ['1. Enviado', '2. Em edição', '3. Pagamento', '4. Liberado'];
  return `
    <div class="grid grid-cols-4 gap-1.5">
      ${labels
        .map((lbl, idx) => {
          const active = step >= idx + 1;
          const isCurrent = step === idx + 1;
          return `
            <div class="space-y-1">
              <div class="h-1.5 rounded-full ${
                active
                  ? idx === 3
                    ? 'bg-emerald-500'
                    : 'bg-[#FF7314]'
                  : 'bg-[#E2E8F0]'
              }"></div>
              <p class="text-[10px] sm:text-[11px] font-bold leading-tight ${
                isCurrent ? 'text-[#0F172A]' : active ? 'text-[#64748B]' : 'text-[#94A3B8]'
              }">${lbl}</p>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

export function renderVideoStudioSection({
  orders,
  isAdminMode,
  isPreview,
  activeClient,
  allClients,
  billingSettings,
  filterStatus = 'all',
  escapeHtml,
  formatDateBr,
  whatsappBase,
  scopedToClient = false,
}) {
  const list = filterStatus === 'all' ? orders : orders.filter((o) => o.status === filterStatus);

  const countNew = orders.filter((o) => o.status === 'enviado').length;
  const countEditing = orders.filter((o) => o.status === 'em_edicao').length;
  const countAwaitingPay = orders.filter(
    (o) => o.status === 'aguardando_pagamento' || o.status === 'pagamento_em_analise'
  ).length;
  const countProofSent = orders.filter((o) => o.status === 'pagamento_em_analise').length;
  const countReleased = orders.filter((o) => o.status === 'liberado').length;

  const totalPendingCents = orders
    .filter((o) => o.status !== 'cancelado' && o.paymentStatus !== 'pago' && o.paymentStatus !== 'isento')
    .reduce((sum, o) => sum + Number(o.priceCents || 0), 0);
  const totalPaidCents = orders
    .filter((o) => o.paymentStatus === 'pago')
    .reduce((sum, o) => sum + Number(o.priceCents || 0), 0);

  const defaultClientId = activeClient?.id || allClients[0]?.id || '';

  return `
    <section class="space-y-5">
      <div class="relative overflow-hidden rounded-3xl bg-white border border-[#FFD7BA] shadow-sm p-5 sm:p-6 space-y-5">
        <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF7314] via-[#FB923C] to-[#FF7314]"></div>
        <img src="/logo-yuuki.png" alt="" aria-hidden="true"
             class="hidden md:block pointer-events-none select-none absolute -right-8 -top-6 w-48 opacity-[0.06] rotate-12" />

        <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[11px] font-bold uppercase tracking-wider">
              <span class="w-1.5 h-1.5 rounded-full bg-[#FF7314]"></span>
              ${isAdminMode ? 'Estúdio de Vídeos & Pagamentos' : 'Envio de Vídeos & Liberação'}
            </span>
            <h2 class="mt-2 font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
              ${
                isAdminMode
                  ? scopedToClient && activeClient
                    ? `Vídeos de ${escapeHtml(activeClient.name)}`
                    : 'Central de Vídeos e Recebimentos'
                  : 'Envie seus vídeos brutos e baixe o arquivo final em HD'
              }
            </h2>
            <p class="mt-1 text-xs sm:text-sm text-[#475569] max-w-2xl leading-relaxed">
              ${
                isAdminMode
                  ? 'Receba os vídeos brutos com mini-briefing, baixe para editar, defina o valor/Pix, suba o arquivo final e libere o download assim que o pagamento for confirmado.'
                  : 'Suba seu vídeo bruto com um mini-briefing rápido. A equipe Yuuki edita, libera a prévia com o Pix e, após a confirmação do pagamento, o download final em HD fica disponível aqui.'
              }
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            ${
              isAdminMode
                ? `<button type="button" data-action="open-billing-settings"
                     class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] transition-colors cursor-pointer">
                     ⚙ Configurar Pix & Preço
                   </button>`
                : ''
            }
            ${
              !isPreview
                ? `<button type="button" data-action="open-upload-video" data-client-id="${escapeHtml(defaultClientId)}"
                     class="btn-shine px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md shadow-[#FF7314]/25 transition-all cursor-pointer flex items-center gap-2">
                     <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 16V4m0 0l-4 4m4-4l4 4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"/></svg>
                     <span>Subir Novo Vídeo</span>
                   </button>`
                : ''
            }
          </div>
        </div>

        <div class="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <p class="text-[11px] font-semibold text-[#64748B]">${isAdminMode ? 'Novos / Em edição' : 'Em produção'}</p>
            <p class="mt-1 font-display text-lg sm:text-xl font-extrabold text-[#0F172A]">${countNew + countEditing}</p>
          </div>
          <div class="p-3.5 rounded-2xl ${countAwaitingPay > 0 ? 'bg-[#FFF5EE] border-[#FFD7BA]' : 'bg-[#F8FAFC] border-[#E2E8F0]'} border">
            <p class="text-[11px] font-semibold ${countAwaitingPay > 0 ? 'text-[#C2410C]' : 'text-[#64748B]'}">Aguardando pagamento</p>
            <p class="mt-1 font-display text-lg sm:text-xl font-extrabold ${countAwaitingPay > 0 ? 'text-[#FF7314]' : 'text-[#0F172A]'}">
              ${countAwaitingPay}${isAdminMode && countProofSent > 0 ? ` <span class="text-xs font-bold text-amber-700">(${countProofSent} comp.)</span>` : ''}
            </p>
          </div>
          <div class="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200">
            <p class="text-[11px] font-semibold text-emerald-700">Vídeos liberados</p>
            <p class="mt-1 font-display text-lg sm:text-xl font-extrabold text-emerald-800">${countReleased}</p>
          </div>
          <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <p class="text-[11px] font-semibold text-[#64748B]">${isAdminMode ? 'Recebido / A receber' : 'Total pago'}</p>
            <p class="mt-1 font-display text-base sm:text-lg font-extrabold text-[#0F172A]">
              ${escapeHtml(formatBrl(totalPaidCents))}
              ${isAdminMode && totalPendingCents > 0 ? `<span class="block text-[11px] font-bold text-[#FF7314]">+ ${escapeHtml(formatBrl(totalPendingCents))} pendente</span>` : ''}
            </p>
          </div>
        </div>

        <div class="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-1">
          <div class="flex flex-wrap items-center gap-1.5">
            ${[
              ['all', `Todos (${orders.length})`],
              ['enviado', `Novos (${countNew})`],
              ['em_edicao', `Em edição (${countEditing})`],
              ['aguardando_pagamento', `Aguardando Pix`],
              ['pagamento_em_analise', `Em análise (${countProofSent})`],
              ['liberado', `Liberados (${countReleased})`],
            ]
              .map(
                ([val, label]) => `
                  <button type="button" data-video-filter="${val}"
                    class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      filterStatus === val
                        ? 'bg-[#FF7314] text-white border-[#FF7314] shadow-xs'
                        : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]'
                    }">
                    ${label}
                  </button>
                `
              )
              .join('')}
          </div>
          ${
            isAdminMode && billingSettings?.pixKey
              ? `<span class="text-[11px] text-[#64748B] font-medium">Chave Pix ativa: <strong class="text-[#0F172A]">${escapeHtml(billingSettings.pixKey)}</strong> • Padrão: <strong class="text-[#FF7314]">${escapeHtml(formatBrl(billingSettings.defaultPriceCents))}</strong></span>`
              : ''
          }
        </div>
      </div>

      ${
        list.length === 0
          ? `<div class="bg-white rounded-3xl border border-[#E2E8F0] p-10 text-center space-y-3">
               <div class="w-14 h-14 mx-auto rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] flex items-center justify-center">
                 <svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
               </div>
               <h3 class="font-display text-lg font-extrabold text-[#0F172A]">Nenhum vídeo nesta etapa ainda</h3>
               <p class="text-sm text-[#64748B] max-w-md mx-auto">
                 ${
                   isAdminMode
                     ? 'Quando um cliente subir um vídeo bruto com mini-briefing, ele aparecerá automaticamente aqui para edição, cobrança e liberação.'
                     : 'Clique em "Subir Novo Vídeo" acima para enviar seu material bruto com um mini-briefing para a Yuuki editar.'
                 }
               </p>
             </div>`
          : `<div class="space-y-4">
               ${list
                 .map((order) =>
                   renderVideoOrderCard({
                     order,
                     isAdminMode,
                     isPreview,
                     allClients,
                     escapeHtml,
                     formatDateBr,
                     whatsappBase,
                     scopedToClient,
                   })
                 )
                 .join('')}
             </div>`
      }
    </section>
  `;
}

function renderVideoOrderCard({
  order,
  isAdminMode,
  isPreview,
  allClients,
  escapeHtml,
  formatDateBr,
  whatsappBase,
  scopedToClient,
}) {
  const st = VIDEO_ORDER_STATUS[order.status] || VIDEO_ORDER_STATUS.enviado;
  const paySt = PAYMENT_STATUS_META[order.paymentStatus] || PAYMENT_STATUS_META.pendente;
  const urg = VIDEO_URGENCIES[order.urgency] || VIDEO_URGENCIES.normal;
  const isUnlocked = order.status === 'liberado' && (order.paymentStatus === 'pago' || order.paymentStatus === 'isento');
  const priceLabel = formatBrl(order.priceCents);
  const priceInputVal = (Number(order.priceCents || 0) / 100).toFixed(2).replace('.', ',');

  const clientObj = allClients.find((c) => c.id === order.clientId);
  const clientWaDigits = String(clientObj?.whatsapp || '').replace(/\D/g, '');
  const adminWaUrl = clientWaDigits
    ? `https://wa.me/${clientWaDigits.startsWith('55') ? clientWaDigits : `55${clientWaDigits}`}?text=${encodeURIComponent(
        `Olá! O vídeo "${order.title}" foi atualizado no Portal Yuuki (${st.label}${
          order.priceCents > 0 && !isUnlocked ? ` — Valor: ${priceLabel}` : ''
        }). Acesse em: ${window.location.origin}/login`
      )}`
    : '';
  const clientWaNotifyUrl = `${whatsappBase}?text=${encodeURIComponent(
    `Olá Yuuki! Acabei de enviar o pagamento do vídeo "${order.title}" (${priceLabel} — Ref: ${order.pixTxId || order.id}).`
  )}`;

  const rawInfoParts = [];
  if (order.rawSourceType === 'link') {
    rawInfoParts.push('Link externo (Drive/WeTransfer)');
  } else {
    if (order.rawFileName) rawInfoParts.push(order.rawFileName);
    if (order.rawSizeBytes) rawInfoParts.push(formatBytes(order.rawSizeBytes));
    if (order.rawDurationSec) rawInfoParts.push(formatDuration(order.rawDurationSec));
  }

  return `
    <article class="bg-white rounded-3xl border ${
      order.status === 'pagamento_em_analise'
        ? 'border-amber-300 shadow-md shadow-amber-900/5'
        : order.status === 'aguardando_pagamento'
          ? 'border-[#FFD7BA] shadow-sm'
          : isUnlocked
            ? 'border-emerald-200 shadow-sm'
            : 'border-[#E2E8F0] shadow-sm'
    } p-5 sm:p-6 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div class="space-y-2 min-w-0">
          <div class="flex flex-wrap items-center gap-1.5">
            ${
              isAdminMode && !scopedToClient
                ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#0F172A] text-white">${escapeHtml(order.clientName)}</span>`
                : ''
            }
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${st.cls}">${st.label}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${paySt.cls}">${paySt.label}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">${escapeHtml(VIDEO_FORMATS[order.format] || order.format)}</span>
            ${order.urgency && order.urgency !== 'normal' ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${urg.cls}">${urg.label}</span>` : ''}
          </div>
          <h3 class="font-display text-lg sm:text-xl font-extrabold text-[#0F172A] leading-snug break-words">${escapeHtml(order.title)}</h3>
          <p class="text-xs text-[#64748B]">
            <strong>${escapeHtml(VIDEO_OBJECTIVES[order.objective] || order.objective)}</strong>
            &bull; Estilo: ${escapeHtml(VIDEO_STYLES[order.editStyle] || order.editStyle)}
            ${order.captionsRequested ? ' &bull; Com legendas' : ''}
            ${order.desiredDate ? ` &bull; Prazo: <strong>${escapeHtml(formatDateBr(order.desiredDate))}</strong>` : ''}
          </p>
        </div>

        <div class="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0 p-3 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA]">
          <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#9A3412]">Valor da edição</span>
          <strong class="font-display text-lg sm:text-xl font-extrabold text-[#FF7314]">${escapeHtml(priceLabel)}</strong>
          ${order.pixTxId ? `<span class="text-[10px] font-mono text-[#64748B]">Ref: ${escapeHtml(order.pixTxId)}</span>` : ''}
        </div>
      </div>

      ${renderOrderTimeline(order.status)}

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-7 space-y-3">
          ${
            order.briefingNotes
              ? `<div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
                   <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">Mini-briefing do vídeo</p>
                   <p class="text-xs sm:text-sm text-[#0F172A] leading-relaxed whitespace-pre-line">${escapeHtml(order.briefingNotes)}</p>
                   ${order.musicPreference ? `<p class="text-[11px] text-[#64748B] pt-1"><strong>Música / Ref.:</strong> ${escapeHtml(order.musicPreference)}</p>` : ''}
                 </div>`
              : ''
          }

          <div class="p-3.5 rounded-2xl bg-white border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2.5">
            <div class="min-w-0">
              <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">Material bruto enviado</p>
              <p class="text-xs font-bold text-[#0F172A] mt-0.5 break-all">${escapeHtml(rawInfoParts.join(' • ') || 'Vídeo bruto')}</p>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 shrink-0">
              ${
                order.rawSourceType === 'link'
                  ? `<a href="${escapeHtml(order.rawExternalUrl)}" target="_blank" rel="noopener noreferrer"
                       class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]">
                       Abrir link bruto ↗
                     </a>`
                  : `<button type="button" data-action="video-play" data-id="${escapeHtml(order.id)}" data-kind="raw" data-title="${escapeHtml(order.title)}"
                       class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">
                       ▶ Ver bruto
                     </button>
                     <button type="button" data-action="video-download" data-id="${escapeHtml(order.id)}" data-kind="raw"
                       class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer">
                       ↓ Baixar bruto
                     </button>`
              }
            </div>
          </div>

          ${
            order.adminNotes
              ? `<div class="p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] text-xs sm:text-sm text-[#0F172A]">
                   <span class="font-extrabold text-[#C2410C]">Nota da Yuuki:</span> ${escapeHtml(order.adminNotes)}
                 </div>`
              : ''
          }
        </div>

        <div class="lg:col-span-5">
          ${
            isAdminMode
              ? renderAdminVideoControlPanel({ order, priceInputVal, isUnlocked, adminWaUrl, escapeHtml })
              : renderClientVideoPaymentPanel({ order, isUnlocked, priceLabel, clientWaNotifyUrl, isPreview, escapeHtml })
          }
        </div>
      </div>

      ${
        !isPreview && (isAdminMode || (order.status === 'enviado' && order.paymentStatus === 'pendente'))
          ? `<div class="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-xs">
               <span class="text-[#94A3B8]">Pedido #${escapeHtml(order.id.slice(0, 8))}</span>
               <button type="button" data-action="delete-video-order" data-id="${escapeHtml(order.id)}" data-title="${escapeHtml(order.title)}"
                 class="font-semibold text-red-600 hover:text-red-800 cursor-pointer">
                 Excluir pedido
               </button>
             </div>`
          : ''
      }
    </article>
  `;
}

function renderClientVideoPaymentPanel({ order, isUnlocked, priceLabel, clientWaNotifyUrl, isPreview, escapeHtml }) {
  if (isUnlocked) {
    return `
      <div class="h-full p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col justify-between gap-3">
        <div class="space-y-1.5">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
            ✓ Liberado em HD
          </span>
          <h4 class="font-display text-base font-extrabold text-emerald-950">Seu vídeo final está pronto!</h4>
          <p class="text-xs text-emerald-800 leading-relaxed">
            Pagamento confirmado. Assista ou faça o download do arquivo final em alta qualidade abaixo.
          </p>
          ${order.finalFileName ? `<p class="text-[11px] font-bold text-emerald-900 pt-1 break-all">${escapeHtml(order.finalFileName)}${order.finalSizeBytes ? ` • ${formatBytes(order.finalSizeBytes)}` : ''}</p>` : ''}
        </div>
        <div class="space-y-2">
          ${
            order.hasFinalVideo
              ? `${
                  order.finalSourceType === 'upload'
                    ? `<button type="button" data-action="video-play" data-id="${escapeHtml(order.id)}" data-kind="final" data-title="${escapeHtml(order.title)}"
                         class="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-emerald-900 bg-white border border-emerald-300 hover:bg-emerald-100 cursor-pointer">
                         ▶ Assistir Vídeo Final em HD
                       </button>`
                    : ''
                }
                 <button type="button" data-action="video-download" data-id="${escapeHtml(order.id)}" data-kind="final"
                   class="btn-shine w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm cursor-pointer">
                   ↓ Baixar Vídeo Final em HD
                 </button>`
              : `<p class="text-xs font-semibold text-emerald-800 bg-white/80 p-3 rounded-xl border border-emerald-200">Pagamento liberado! A equipe Yuuki está anexando o arquivo final.</p>`
          }
        </div>
      </div>
    `;
  }

  if (order.status === 'pagamento_em_analise') {
    return `
      <div class="h-full p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col justify-between gap-3">
        <div class="space-y-1.5">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-extrabold uppercase tracking-wider">
            ⏳ Pagamento em análise
          </span>
          <h4 class="font-display text-base font-extrabold text-amber-950">Recebemos seu aviso de pagamento!</h4>
          <p class="text-xs text-amber-900 leading-relaxed">
            Assim que o Gabriel confirmar o recebimento de <strong>${escapeHtml(priceLabel)}</strong>, o botão de download em HD será liberado automaticamente aqui.
          </p>
          ${order.receiptNote ? `<p class="text-[11px] bg-white/80 p-2.5 rounded-xl border border-amber-200 text-[#0F172A]">${escapeHtml(order.receiptNote)}</p>` : ''}
        </div>
        <div class="space-y-2">
          ${
            order.hasPreviewVideo
              ? `<button type="button" data-action="video-play" data-id="${escapeHtml(order.id)}" data-kind="preview" data-title="${escapeHtml(order.title)}"
                   class="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-[#0F172A] bg-white border border-amber-300 hover:border-[#FF7314] cursor-pointer">
                   ▶ Ver prévia bloqueada
                 </button>`
              : ''
          }
          <a href="${clientWaNotifyUrl}" target="_blank" rel="noopener noreferrer"
            class="block w-full text-center py-2.5 px-4 rounded-xl text-xs font-bold text-emerald-800 bg-white border border-emerald-200 hover:bg-emerald-50">
            Avisar no WhatsApp da Yuuki →
          </a>
        </div>
      </div>
    `;
  }

  if (order.status === 'aguardando_pagamento') {
    return `
      <div class="h-full p-4 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] flex flex-col justify-between gap-3">
        <div class="space-y-1.5">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FF7314] text-white text-[10px] font-extrabold uppercase tracking-wider">
            🔒 Arquivo Final Pronto — Pague p/ Liberar
          </span>
          <h4 class="font-display text-base font-extrabold text-[#0F172A]">Edição concluída!</h4>
          <p class="text-xs text-[#475569] leading-relaxed">
            Seu vídeo editado já está pronto. O download em HD sem marca d'água é liberado mediante o pagamento de <strong class="text-[#FF7314]">${escapeHtml(priceLabel)}</strong>.
          </p>
        </div>
        <div class="space-y-2">
          ${
            order.hasPreviewVideo
              ? `<button type="button" data-action="video-play" data-id="${escapeHtml(order.id)}" data-kind="preview" data-title="${escapeHtml(order.title)}"
                   class="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-[#0F172A] bg-white border border-[#FFD7BA] hover:border-[#FF7314] hover:text-[#FF7314] cursor-pointer">
                   ▶ Assistir Prévia (com marca d'água)
                 </button>`
              : ''
          }
          <button type="button" data-action="open-video-checkout" data-id="${escapeHtml(order.id)}" ${isPreview ? 'title="Faça login para gerar o Pix real"' : ''}
            class="btn-shine w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md shadow-[#FF7314]/25 cursor-pointer">
            Pagar ${escapeHtml(priceLabel)} e Liberar Download
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div class="h-full p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col justify-between gap-3">
      <div class="space-y-1.5">
        <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[#475569] text-[10px] font-extrabold uppercase tracking-wider">
          ${order.status === 'em_edicao' ? '🎬 Em edição' : '📥 Recebido pela Yuuki'}
        </span>
        <h4 class="font-display text-base font-extrabold text-[#0F172A]">
          ${order.status === 'em_edicao' ? 'A equipe está editando seu vídeo' : 'Vídeo recebido com sucesso!'}
        </h4>
        <p class="text-xs text-[#64748B] leading-relaxed">
          Assim que a edição ficar pronta, a prévia e o Pix para liberação do download em HD aparecerão automaticamente aqui.
        </p>
      </div>
      <div class="p-2.5 rounded-xl bg-white border border-[#E2E8F0] text-[11px] text-[#475569] flex items-center justify-between">
        <span>Download em HD</span>
        <span class="font-bold text-[#94A3B8]">🔒 Bloqueado até entrega e pagamento</span>
      </div>
    </div>
  `;
}

function renderAdminVideoControlPanel({ order, priceInputVal, isUnlocked, adminWaUrl, escapeHtml }) {
  return `
    <div class="h-full p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
      <div class="flex items-center justify-between gap-2">
        <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#FF7314]">Gestão Admin & Liberação</p>
        ${
          order.hasFinalVideo
            ? `<span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold">✓ Final anexado</span>`
            : `<span class="px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-600 text-[10px] font-bold">Sem arquivo final</span>`
        }
      </div>

      ${
        order.receiptNote || order.hasReceiptFile
          ? `<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
               <p class="text-[11px] font-extrabold text-amber-900">Comprovante / aviso do cliente:</p>
               ${order.receiptNote ? `<p class="text-xs text-[#0F172A]">${escapeHtml(order.receiptNote)}</p>` : ''}
               ${
                 order.hasReceiptFile
                   ? `<button type="button" data-action="video-view-receipt" data-id="${escapeHtml(order.id)}"
                        class="px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-amber-900 text-[11px] font-bold hover:bg-amber-100 cursor-pointer">
                        📎 Abrir comprovante anexado
                      </button>`
                   : ''
               }
             </div>`
          : ''
      }

      <form data-form="admin-video-order" data-id="${escapeHtml(order.id)}" class="space-y-2.5">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div>
            <label class="block text-[10px] font-bold text-[#64748B] mb-0.5">Etapa</label>
            <select name="status" class="w-full px-2.5 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#0F172A]">
              ${Object.entries(VIDEO_ORDER_STATUS)
                .map(([k, v]) => `<option value="${k}" ${order.status === k ? 'selected' : ''}>${v.label}</option>`)
                .join('')}
            </select>
          </div>
          <div>
            <label class="block text-[10px] font-bold text-[#64748B] mb-0.5">Valor (R$)</label>
            <input name="priceBrl" type="text" value="${escapeHtml(priceInputVal)}" placeholder="180,00"
              class="w-full px-2.5 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none" />
          </div>
        </div>

        <div>
          <label class="block text-[10px] font-bold text-[#64748B] mb-0.5">Link de pagamento opcional (Cartão / Mercado Pago / Stripe)</label>
          <input name="paymentLink" type="url" value="${escapeHtml(order.paymentLink || '')}" placeholder="https://... (opcional além do Pix)"
            class="w-full px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs text-[#0F172A] focus:border-[#FF7314] focus:outline-none" />
        </div>

        <div>
          <label class="block text-[10px] font-bold text-[#64748B] mb-0.5">Mensagem para o cliente</label>
          <textarea name="adminNotes" rows="2" maxlength="1200" placeholder="Ex: Edição finalizada! Veja a prévia e faça o Pix para liberar o download."
            class="w-full px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs text-[#0F172A] focus:border-[#FF7314] focus:outline-none">${escapeHtml(order.adminNotes || '')}</textarea>
        </div>

        <button type="submit"
          class="w-full py-2 px-3 rounded-xl text-xs font-bold text-[#0F172A] bg-white border border-[#E2E8F0] hover:border-[#FF7314] hover:text-[#FF7314] cursor-pointer">
          Salvar valor, nota e etapa
        </button>
      </form>

      <div class="pt-2 border-t border-[#E2E8F0] space-y-2">
        <button type="button" data-action="open-upload-final-video" data-id="${escapeHtml(order.id)}"
          class="w-full py-2.5 px-3 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer">
          ${order.hasFinalVideo ? '↑ Substituir Arquivo Final Editado' : '↑ Enviar Vídeo Final Editado'}
        </button>

        ${
          order.hasFinalVideo
            ? `<button type="button" data-action="video-download" data-id="${escapeHtml(order.id)}" data-kind="final"
                 class="w-full py-2 px-3 rounded-xl text-xs font-semibold text-[#475569] bg-white border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">
                 Testar / Baixar arquivo final anexado
               </button>`
            : ''
        }

        ${
          isUnlocked
            ? `<button type="button" data-action="reopen-video-payment" data-id="${escapeHtml(order.id)}"
                 class="w-full py-2 px-3 rounded-xl text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 hover:bg-amber-100 cursor-pointer">
                 🔒 Bloquear download novamente
               </button>`
            : `<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                 <button type="button" data-action="confirm-video-payment" data-id="${escapeHtml(order.id)}"
                   class="btn-shine py-2.5 px-3 rounded-xl text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm cursor-pointer">
                   ✓ Confirmar Pago e Liberar
                 </button>
                 <button type="button" data-action="waive-video-payment" data-id="${escapeHtml(order.id)}"
                   class="py-2.5 px-3 rounded-xl text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200 hover:bg-teal-100 cursor-pointer">
                   Liberar Cortesia
                 </button>
               </div>`
        }

        ${
          adminWaUrl
            ? `<a href="${adminWaUrl}" target="_blank" rel="noopener noreferrer"
                 class="block w-full text-center py-2 px-3 rounded-xl text-xs font-bold text-emerald-700 bg-white border border-emerald-200 hover:bg-emerald-50">
                 Avisar cliente no WhatsApp →
               </a>`
            : ''
        }
      </div>
    </div>
  `;
}

// ========================
// API HELPERS & CHUNKED UPLOADER
// ========================

async function apiJson(user, url, options = {}) {
  if (!user) throw new Error('Faça login para executar esta ação.');
  const token = await user.getIdToken();
  const resp = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });
  const body = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    throw new Error(body.error || `Erro na requisição (${resp.status}).`);
  }
  return body;
}

async function uploadFileInChunks({ user, orderId, kind, file, onProgress }) {
  const token = await user.getIdToken();
  const totalChunks = Math.ceil(file.size / CHUNK_SIZE_BYTES);

  for (let index = 0; index < totalChunks; index += 1) {
    const start = index * CHUNK_SIZE_BYTES;
    const end = Math.min(file.size, start + CHUNK_SIZE_BYTES);
    const slice = file.slice(start, end);
    const buf = await slice.arrayBuffer();

    const resp = await fetch(
      `/api/videos/orders/${encodeURIComponent(orderId)}/chunk?kind=${encodeURIComponent(kind)}&index=${index}&total=${totalChunks}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/octet-stream',
          Authorization: `Bearer ${token}`,
        },
        body: buf,
      }
    );
    const body = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      throw new Error(body.error || `Falha ao enviar bloco ${index + 1}/${totalChunks}.`);
    }
    if (onProgress) {
      onProgress(Math.round(((index + 1) / totalChunks) * 100), index + 1, totalChunks);
    }
  }

  return apiJson(user, `/api/videos/orders/${encodeURIComponent(orderId)}/complete-upload`, {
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

// ========================
// MODALS: UPLOAD RAW, UPLOAD FINAL, PLAYER, CHECKOUT PIX, BILLING SETTINGS
// ========================

export function createVideoStudioController({
  getState,
  requireAuth,
  showToast,
  closeModal,
  escapeHtml,
  onBillingUpdated,
}) {
  async function loadBillingSettings() {
    const state = getState();
    if (!state.user) return null;
    try {
      const res = await apiJson(state.user, '/api/billing/settings', { method: 'GET' });
      if (res.settings && onBillingUpdated) onBillingUpdated(res.settings);
      return res.settings;
    } catch {
      return null;
    }
  }

  function openUploadRawVideoModal(fixedClientId = '') {
    const state = getState();
    if (!requireAuth()) return;
    const root = document.getElementById('modal-root');
    if (!root) return;

    document.body.style.overflow = 'hidden';
    const selectedClientId =
      fixedClientId || state.adminSelectedClientId || state.clients[0]?.id || '';
    let sourceMode = 'upload';
    let selectedFile = null;
    let detectedDuration = 0;

    root.innerHTML = `
      <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-2xl p-5 sm:p-7 my-auto max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
            <div>
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] font-bold uppercase tracking-wider">
                Estúdio de Vídeos Yuuki
              </span>
              <h2 class="mt-1.5 font-display text-xl font-extrabold text-[#0F172A]">Subir Vídeo + Mini-Briefing</h2>
              <p class="text-xs text-[#64748B] mt-0.5">Envie o vídeo bruto e diga o que espera da edição. O arquivo final é liberado mediante pagamento.</p>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer shrink-0">✕</button>
          </div>

          <form id="modal-upload-video-form" class="mt-5 space-y-4">
            ${
              state.isAdmin
                ? `<div>
                     <label class="block text-xs font-bold text-[#0F172A] mb-1">Cliente *</label>
                     <select name="clientId" required class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm font-semibold">
                       ${state.clients.map((c) => `<option value="${escapeHtml(c.id)}" ${selectedClientId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
                     </select>
                   </div>`
                : `<input type="hidden" name="clientId" value="${escapeHtml(selectedClientId)}" />`
            }

            <div>
              <label class="block text-xs font-bold text-[#0F172A] mb-1.5">Como deseja enviar o vídeo bruto? *</label>
              <div class="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <button type="button" data-raw-mode="upload"
                  class="py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer bg-[#FF7314] text-white shadow-xs">
                  ↑ Subir arquivo (até 25 MB)
                </button>
                <button type="button" data-raw-mode="link"
                  class="py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer text-[#475569] hover:text-[#FF7314]">
                  🔗 Link Drive / WeTransfer (4K+)
                </button>
              </div>
            </div>

            <div id="raw-upload-box" class="space-y-2">
              <label id="raw-dropzone" class="flex flex-col items-center justify-center gap-2 p-5 rounded-2xl border-2 border-dashed border-[#FFD7BA] bg-[#FFF5EE]/50 hover:bg-[#FFF5EE] transition-colors cursor-pointer text-center">
                <input id="input-raw-file" type="file" accept="video/mp4,video/quicktime,video/webm,video/*" class="hidden" />
                <span class="w-10 h-10 rounded-xl bg-white border border-[#FFD7BA] text-[#FF7314] flex items-center justify-center font-extrabold text-lg">↑</span>
                <div>
                  <p class="text-sm font-bold text-[#0F172A]">Clique para escolher o vídeo ou arraste aqui</p>
                  <p class="text-xs text-[#64748B] mt-0.5">MP4, MOV ou WEBM até 25 MB</p>
                </div>
                <p id="raw-file-meta" class="text-xs font-bold text-[#FF7314] hidden"></p>
              </label>
            </div>

            <div id="raw-link-box" class="hidden">
              <label class="block text-xs font-bold text-[#0F172A] mb-1">Link do vídeo bruto (Google Drive, WeTransfer, Dropbox) *</label>
              <input id="input-raw-url" name="rawExternalUrl" type="url" placeholder="https://drive.google.com/..."
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>

            <div>
              <label class="block text-xs font-bold text-[#0F172A] mb-1">Título do vídeo *</label>
              <input name="title" type="text" required maxlength="140" placeholder="Ex: Tour pelos laboratórios — Matrículas 2027"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Objetivo</label>
                <select name="objective" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                  ${Object.entries(VIDEO_OBJECTIVES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Formato</label>
                <select name="format" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                  ${Object.entries(VIDEO_FORMATS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Estilo de edição</label>
                <select name="editStyle" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                  ${Object.entries(VIDEO_STYLES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}
                </select>
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-[#0F172A] mb-1">Mini-briefing (o que é o vídeo, o que destacar ou cortar) *</label>
              <textarea name="briefingNotes" rows="3" required maxlength="1500"
                placeholder="Ex: Vídeo gravado na feira de ciências. Quero cortes dinâmicos, destaque para os alunos falando e chamada final convidando os pais para agendar visita."
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none"></textarea>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Música / Referência</label>
                <input name="musicPreference" type="text" maxlength="160" placeholder="Opcional"
                  class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Prazo desejado</label>
                <input name="desiredDate" type="date"
                  class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Urgência</label>
                <select name="urgency" class="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm">
                  <option value="normal">Normal</option>
                  <option value="alta">Alta prioridade</option>
                  <option value="urgente">Urgente</option>
                </select>
              </div>
            </div>

            <label class="flex items-center gap-2.5 p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
              <input name="captionsRequested" type="checkbox" checked class="w-4 h-4 accent-[#FF7314]" />
              <span class="text-xs sm:text-sm font-semibold text-[#0F172A]">Quero legendas dinâmicas na edição</span>
            </label>

            <div id="raw-upload-progress" class="hidden p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-2">
              <div class="flex items-center justify-between text-xs font-bold text-[#C2410C]">
                <span id="raw-progress-label">Enviando vídeo...</span>
                <span id="raw-progress-pct">0%</span>
              </div>
              <div class="h-2 rounded-full bg-white overflow-hidden border border-[#FFD7BA]">
                <div id="raw-progress-bar" class="h-full bg-[#FF7314] transition-all duration-150" style="width:0%"></div>
              </div>
            </div>

            <div class="pt-2 flex items-center justify-end gap-2.5">
              <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
              <button id="btn-submit-raw-video" type="submit" class="btn-shine px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md shadow-[#FF7314]/25 cursor-pointer">
                Enviar vídeo para a Yuuki
              </button>
            </div>
          </form>
        </div>
      </div>
    `;

    root.querySelector('[data-modal-backdrop]')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget || e.target.closest('[data-close-modal]')) closeModal();
    });

    const uploadBox = root.querySelector('#raw-upload-box');
    const linkBox = root.querySelector('#raw-link-box');
    root.querySelectorAll('[data-raw-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sourceMode = btn.dataset.rawMode;
        root.querySelectorAll('[data-raw-mode]').forEach((b) => {
          const active = b.dataset.rawMode === sourceMode;
          b.className = active
            ? 'py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer bg-[#FF7314] text-white shadow-xs'
            : 'py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer text-[#475569] hover:text-[#FF7314]';
        });
        uploadBox.classList.toggle('hidden', sourceMode !== 'upload');
        linkBox.classList.toggle('hidden', sourceMode !== 'link');
      });
    });

    const fileInput = root.querySelector('#input-raw-file');
    const fileMeta = root.querySelector('#raw-file-meta');
    const handleFilePicked = async (file) => {
      if (!file) return;
      if (file.size > MAX_VIDEO_SIZE_BYTES) {
        showToast('Esse vídeo passa de 25 MB. Use a aba "Link Drive / WeTransfer (4K+)"!', 'error');
        return;
      }
      selectedFile = file;
      detectedDuration = await detectVideoDuration(file);
      fileMeta.textContent = `✓ ${file.name} (${formatBytes(file.size)}${detectedDuration ? ` • ${formatDuration(detectedDuration)}` : ''})`;
      fileMeta.classList.remove('hidden');
    };

    fileInput?.addEventListener('change', (e) => handleFilePicked(e.target.files?.[0]));
    const dropzone = root.querySelector('#raw-dropzone');
    dropzone?.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('border-[#FF7314]');
    });
    dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('border-[#FF7314]'));
    dropzone?.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('border-[#FF7314]');
      handleFilePicked(e.dataTransfer?.files?.[0]);
    });

    root.querySelector('#modal-upload-video-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const submitBtn = root.querySelector('#btn-submit-raw-video');
      const progressBox = root.querySelector('#raw-upload-progress');
      const progressLabel = root.querySelector('#raw-progress-label');
      const progressPct = root.querySelector('#raw-progress-pct');
      const progressBar = root.querySelector('#raw-progress-bar');

      if (sourceMode === 'upload' && !selectedFile) {
        showToast('Selecione um arquivo de vídeo para enviar (ou troque para a aba de Link).', 'error');
        return;
      }

      const payload = {
        clientId: String(fd.get('clientId') || ''),
        title: String(fd.get('title') || '').trim(),
        objective: String(fd.get('objective') || 'matriculas'),
        format: String(fd.get('format') || 'reels'),
        editStyle: String(fd.get('editStyle') || 'dinamico'),
        briefingNotes: String(fd.get('briefingNotes') || '').trim(),
        musicPreference: String(fd.get('musicPreference') || '').trim(),
        desiredDate: String(fd.get('desiredDate') || '').trim(),
        urgency: String(fd.get('urgency') || 'normal'),
        captionsRequested: fd.get('captionsRequested') === 'on',
        rawSourceType: sourceMode,
        rawExternalUrl: sourceMode === 'link' ? String(fd.get('rawExternalUrl') || '').trim() : '',
        rawFileName: selectedFile ? selectedFile.name : '',
        rawMimeType: selectedFile ? selectedFile.type || 'video/mp4' : '',
        rawSizeBytes: selectedFile ? selectedFile.size : 0,
        rawDurationSec: detectedDuration,
      };

      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';

      try {
        const created = await apiJson(state.user, '/api/videos/orders', {
          method: 'POST',
          body: JSON.stringify(payload),
        });

        if (sourceMode === 'upload' && selectedFile) {
          progressBox.classList.remove('hidden');
          await uploadFileInChunks({
            user: state.user,
            orderId: created.id,
            kind: 'raw',
            file: selectedFile,
            onProgress: (pct, cur, total) => {
              progressLabel.textContent = `Enviando vídeo bruto (${cur}/${total})...`;
              progressPct.textContent = `${pct}%`;
              progressBar.style.width = `${pct}%`;
            },
          });
        }

        showToast('Vídeo e mini-briefing enviados para a Yuuki!');
        closeModal();
      } catch (err) {
        showToast(err?.message || 'Erro ao enviar vídeo.', 'error');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enviar vídeo para a Yuuki';
      }
    });
  }

  function openUploadFinalVideoModal(order) {
    const state = getState();
    if (!requireAuth() || !state.isAdmin) return;
    const root = document.getElementById('modal-root');
    if (!root) return;

    document.body.style.overflow = 'hidden';
    let finalMode = 'upload';
    let selectedFile = null;

    root.innerHTML = `
      <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-xl p-5 sm:p-7 my-auto max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
            <div>
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] font-bold uppercase tracking-wider">
                Entrega Protegida por Pagamento
              </span>
              <h2 class="mt-1.5 font-display text-xl font-extrabold text-[#0F172A]">Enviar Arquivo Final Editado</h2>
              <p class="text-xs text-[#64748B] mt-0.5">Pedido: <strong class="text-[#0F172A]">${escapeHtml(order.title)}</strong> (${escapeHtml(order.clientName)})</p>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer">✕</button>
          </div>

          <form id="modal-upload-final-form" class="mt-5 space-y-4">
            <div class="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <button type="button" data-final-mode="upload"
                class="py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer bg-[#FF7314] text-white shadow-xs">
                ↑ Subir vídeo final (até 25 MB)
              </button>
              <button type="button" data-final-mode="link"
                class="py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer text-[#475569] hover:text-[#FF7314]">
                🔒 Link HD protegido (Drive/Vimeo)
              </button>
            </div>

            <div id="final-upload-box">
              <label class="flex flex-col items-center justify-center gap-2 p-5 rounded-2xl border-2 border-dashed border-[#FFD7BA] bg-[#FFF5EE]/50 hover:bg-[#FFF5EE] transition-colors cursor-pointer text-center">
                <input id="input-final-file" type="file" accept="video/mp4,video/quicktime,video/webm,video/*" class="hidden" />
                <span class="w-10 h-10 rounded-xl bg-white border border-[#FFD7BA] text-[#FF7314] flex items-center justify-center font-extrabold text-lg">↑</span>
                <div>
                  <p class="text-sm font-bold text-[#0F172A]">Selecionar vídeo final editado</p>
                  <p class="text-xs text-[#64748B] mt-0.5">O cliente verá prévia com marca d'água e só baixa em HD após o pagamento.</p>
                </div>
                <p id="final-file-meta" class="text-xs font-bold text-[#FF7314] hidden"></p>
              </label>
            </div>

            <div id="final-link-box" class="hidden space-y-3">
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Link final protegido (só aparece para o cliente após pago) *</label>
                <input name="finalExternalUrl" type="url" placeholder="https://drive.google.com/..."
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Nome do arquivo exibido</label>
                <input name="finalFileName" type="text" value="${escapeHtml(`${order.title} — Final HD.mp4`)}"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
              </div>
            </div>

            <div id="final-upload-progress" class="hidden p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-2">
              <div class="flex items-center justify-between text-xs font-bold text-[#C2410C]">
                <span id="final-progress-label">Enviando vídeo final...</span>
                <span id="final-progress-pct">0%</span>
              </div>
              <div class="h-2 rounded-full bg-white overflow-hidden border border-[#FFD7BA]">
                <div id="final-progress-bar" class="h-full bg-[#FF7314] transition-all duration-150" style="width:0%"></div>
              </div>
            </div>

            <div class="pt-2 flex items-center justify-end gap-2.5">
              <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
              <button id="btn-submit-final-video" type="submit" class="btn-shine px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md cursor-pointer">
                Salvar Arquivo Final
              </button>
            </div>
          </form>
        </div>
      </div>
    `;

    root.querySelector('[data-modal-backdrop]')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget || e.target.closest('[data-close-modal]')) closeModal();
    });

    const uploadBox = root.querySelector('#final-upload-box');
    const linkBox = root.querySelector('#final-link-box');
    root.querySelectorAll('[data-final-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        finalMode = btn.dataset.finalMode;
        root.querySelectorAll('[data-final-mode]').forEach((b) => {
          const active = b.dataset.finalMode === finalMode;
          b.className = active
            ? 'py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer bg-[#FF7314] text-white shadow-xs'
            : 'py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer text-[#475569] hover:text-[#FF7314]';
        });
        uploadBox.classList.toggle('hidden', finalMode !== 'upload');
        linkBox.classList.toggle('hidden', finalMode !== 'link');
      });
    });

    const fileInput = root.querySelector('#input-final-file');
    const fileMeta = root.querySelector('#final-file-meta');
    fileInput?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      if (f.size > MAX_VIDEO_SIZE_BYTES) {
        showToast('Esse vídeo passa de 25 MB. Use a opção "Link HD protegido"!', 'error');
        return;
      }
      selectedFile = f;
      fileMeta.textContent = `✓ ${f.name} (${formatBytes(f.size)})`;
      fileMeta.classList.remove('hidden');
    });

    root.querySelector('#modal-upload-final-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const submitBtn = root.querySelector('#btn-submit-final-video');
      const progressBox = root.querySelector('#final-upload-progress');
      const progressLabel = root.querySelector('#final-progress-label');
      const progressPct = root.querySelector('#final-progress-pct');
      const progressBar = root.querySelector('#final-progress-bar');

      submitBtn.disabled = true;
      submitBtn.textContent = 'Salvando...';

      try {
        if (finalMode === 'upload') {
          if (!selectedFile) {
            throw new Error('Selecione o arquivo de vídeo final.');
          }
          progressBox.classList.remove('hidden');
          await uploadFileInChunks({
            user: state.user,
            orderId: order.id,
            kind: 'final',
            file: selectedFile,
            onProgress: (pct, cur, total) => {
              progressLabel.textContent = `Subindo arquivo final (${cur}/${total})...`;
              progressPct.textContent = `${pct}%`;
              progressBar.style.width = `${pct}%`;
            },
          });
        } else {
          const extUrl = String(fd.get('finalExternalUrl') || '').trim();
          const finalFileName = String(fd.get('finalFileName') || '').trim();
          if (!extUrl) throw new Error('Informe o link protegido do arquivo final.');
          await apiJson(state.user, `/api/videos/orders/${encodeURIComponent(order.id)}/admin`, {
            method: 'PATCH',
            body: JSON.stringify({ finalExternalUrl: extUrl, finalFileName }),
          });
        }

        showToast('Arquivo final salvo! O cliente já pode ver a cobrança e liberar após o pagamento.');
        closeModal();
      } catch (err) {
        showToast(err?.message || 'Erro ao enviar vídeo final.', 'error');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Salvar Arquivo Final';
      }
    });
  }

  async function openVideoPlayerModal(orderId, kind, title) {
    const state = getState();
    if (!state.user) {
      showToast('Faça login para reproduzir vídeos reais do portal.', 'info');
      return;
    }

    try {
      const res = await apiJson(state.user, `/api/videos/orders/${encodeURIComponent(orderId)}/access-token`, {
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

      const isLockedPreview = kind === 'preview';
      const badgeText =
        kind === 'raw' ? 'Vídeo Bruto' : kind === 'final' ? '✓ Vídeo Final em HD' : '🔒 Prévia Protegida';

      root.innerHTML = `
        <div class="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
          <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-3xl p-4 sm:p-6 my-auto space-y-4">
            <div class="flex items-start justify-between gap-3">
              <div>
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                  kind === 'final'
                    ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                    : 'bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314]'
                }">${badgeText}</span>
                <h3 class="mt-1 font-display text-lg font-extrabold text-[#0F172A]">${escapeHtml(title || 'Reprodutor Yuuki')}</h3>
              </div>
              <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer">✕</button>
            </div>

            <div class="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video flex items-center justify-center select-none" oncontextmenu="return false">
              <video id="yuuki-video-player" src="${escapeHtml(res.url)}" controls ${
                isLockedPreview ? 'controlsList="nodownload noplaybackrate" disablePictureInPicture' : ''
              } playsinline class="w-full h-full max-h-[65vh] object-contain"></video>
              ${
                isLockedPreview
                  ? `<div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-hidden">
                       <div class="rotate-[-22deg] text-center space-y-4 opacity-50">
                         <p class="font-display text-xl sm:text-3xl font-extrabold tracking-widest text-white drop-shadow-md">PRÉVIA YUUKI</p>
                         <p class="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#FF7314] bg-black/50 px-4 py-1 rounded-full">Download em HD liberado após pagamento</p>
                       </div>
                     </div>`
                  : ''
              }
            </div>

            ${
              isLockedPreview
                ? `<div class="p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                     <p class="text-xs text-[#0F172A]"><strong>Prévia protegida:</strong> esta visualização possui marca d'água. Realize o pagamento para liberar o download sem marca d'água em HD.</p>
                     <button type="button" id="btn-player-goto-pay" class="px-4 py-2 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-xs font-extrabold cursor-pointer shrink-0">
                       Pagar e Liberar HD →
                     </button>
                   </div>`
                : `<div class="flex justify-end">
                     <button type="button" id="btn-player-download" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer">
                       ↓ Baixar arquivo
                     </button>
                   </div>`
            }
          </div>
        </div>
      `;

      root.querySelector('[data-modal-backdrop]')?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget || e.target.closest('[data-close-modal]')) closeModal();
      });

      if (isLockedPreview) {
        const videoEl = root.querySelector('#yuuki-video-player');
        videoEl?.addEventListener('timeupdate', () => {
          if (videoEl.duration > 18 && videoEl.currentTime > 15) {
            videoEl.pause();
            videoEl.currentTime = 0;
            showToast('Prévia limitada a 15s. Realize o pagamento para liberar o vídeo completo em HD!', 'info');
          }
        });
        root.querySelector('#btn-player-goto-pay')?.addEventListener('click', () => {
          closeModal();
          openCheckoutModal(orderId);
        });
      } else {
        root.querySelector('#btn-player-download')?.addEventListener('click', () => {
          triggerVideoDownload(orderId, kind);
        });
      }
    } catch (err) {
      showToast(err?.message || 'Não foi possível abrir o vídeo.', 'error');
    }
  }

  async function triggerVideoDownload(orderId, kind) {
    const state = getState();
    if (!state.user) {
      showToast('Faça login para baixar o arquivo.', 'info');
      return;
    }
    try {
      const res = await apiJson(state.user, `/api/videos/orders/${encodeURIComponent(orderId)}/access-token`, {
        method: 'POST',
        body: JSON.stringify({ kind, download: true }),
      });
      if (res.sourceType === 'link' && res.externalUrl) {
        window.open(res.externalUrl, '_blank', 'noopener,noreferrer');
        return;
      }
      const a = document.createElement('a');
      a.href = res.url;
      a.download = res.fileName || 'video-yuuki.mp4';
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('Download iniciado!');
    } catch (err) {
      showToast(err?.message || 'Download indisponível.', 'error');
    }
  }

  async function openReceiptViewer(orderId) {
    const state = getState();
    if (!state.user) return;
    try {
      const res = await apiJson(state.user, `/api/videos/orders/${encodeURIComponent(orderId)}/access-token`, {
        method: 'POST',
        body: JSON.stringify({ kind: 'receipt', download: false }),
      });
      window.open(res.url, '_blank', 'noopener,noreferrer');
    } catch (err) {
      showToast(err?.message || 'Comprovante indisponível.', 'error');
    }
  }

  async function openCheckoutModal(orderId) {
    const state = getState();
    if (!state.user) {
      showToast('Faça login para gerar o Pix real e liberar o download.', 'info');
      return;
    }
    const order = state.videoOrders.find((o) => o.id === orderId);
    if (!order) return;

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
      const info = await apiJson(state.user, `/api/videos/orders/${encodeURIComponent(orderId)}/payment-info`, {
        method: 'GET',
      });
      let receiptFile = null;

      root.innerHTML = `
        <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
          <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-lg p-5 sm:p-7 my-auto space-y-4 max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
            <div class="flex items-start justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
              <div>
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] font-extrabold uppercase tracking-wider">
                  Pagamento para Liberação em HD
                </span>
                <h2 class="mt-1.5 font-display text-lg sm:text-xl font-extrabold text-[#0F172A]">${escapeHtml(order.title)}</h2>
                <p class="text-xs text-[#64748B] mt-0.5">Valor: <strong class="text-[#FF7314] text-sm">${escapeHtml(formatBrl(info.priceCents))}</strong> &bull; Ref: <span class="font-mono">${escapeHtml(info.pixTxId)}</span></p>
              </div>
              <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer shrink-0">✕</button>
            </div>

            ${
              info.pixPayload
                ? `<div class="p-4 rounded-2xl bg-[#FFF5EE]/70 border border-[#FFD7BA] space-y-3 text-center">
                     <p class="text-xs font-extrabold uppercase tracking-wider text-[#9A3412]">Pague via Pix (QR Code ou Copia e Cola)</p>
                     ${info.pixQrSvg ? `<div class="mx-auto w-44 h-44 bg-white p-2 rounded-2xl border border-[#FFD7BA] shadow-xs flex items-center justify-center [&>svg]:w-full [&>svg]:h-full">${info.pixQrSvg}</div>` : ''}
                     <div class="text-[11px] text-[#475569]">
                       Favorecido: <strong>${escapeHtml(info.merchantName)}</strong> &bull; Chave: <strong>${escapeHtml(info.pixKey)}</strong>
                     </div>
                     <button type="button" id="btn-copy-pix-code"
                       class="btn-shine w-full py-2.5 px-4 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer">
                       Copiar código Pix (Copia e Cola)
                     </button>
                   </div>`
                : ''
            }

            ${
              info.paymentLink
                ? `<a href="${escapeHtml(info.paymentLink)}" target="_blank" rel="noopener noreferrer"
                     class="block w-full text-center py-3 px-4 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold">
                     Pagar via Cartão / Link Externo ↗
                   </a>`
                : ''
            }

            ${info.paymentInstructions ? `<p class="text-xs text-[#475569] leading-relaxed">${escapeHtml(info.paymentInstructions)}</p>` : ''}

            <form id="form-submit-proof" class="pt-3 border-t border-[#E2E8F0] space-y-3">
              <p class="text-xs font-extrabold text-[#0F172A]">Já realizou o pagamento? Envie o comprovante:</p>
              <label class="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#F8FAFC] border border-dashed border-[#CBD5E1] hover:border-[#FF7314] cursor-pointer text-xs">
                <input id="input-receipt-file" type="file" accept="image/png,image/jpeg,image/webp,application/pdf" class="hidden" />
                <span id="receipt-file-label" class="font-semibold text-[#475569] truncate">📎 Anexar print ou PDF do comprovante (opcional)</span>
                <span class="px-2.5 py-1 rounded-lg bg-white border border-[#E2E8F0] text-[#0F172A] font-bold shrink-0">Escolher</span>
              </label>
              <input name="receiptNote" type="text" maxlength="500" placeholder="Observação opcional (ex: Pix pago às 15h10)"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
              <button id="btn-send-proof" type="submit"
                class="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer">
                ✓ Já fiz o pagamento — Enviar p/ Liberação
              </button>
            </form>

            ${
              info.sandboxInstantPayEnabled
                ? `<div class="pt-3 border-t border-dashed border-[#FFD7BA] space-y-1.5">
                     <p class="text-[11px] font-bold text-[#9A3412] text-center">Ambiente de Testes (plataforma-teste)</p>
                     <button type="button" id="btn-sandbox-pay"
                       class="w-full py-2.5 px-4 rounded-xl bg-[#FFF5EE] hover:bg-[#FF7314] hover:text-white border border-[#FFD7BA] text-[#C2410C] text-xs font-extrabold transition-colors cursor-pointer">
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

      root.querySelector('#btn-copy-pix-code')?.addEventListener('click', async () => {
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(info.pixPayload);
          } else {
            const ta = document.createElement('textarea');
            ta.value = info.pixPayload;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
          }
          showToast('Código Pix Copia e Cola copiado!');
        } catch {
          showToast('Não foi possível copiar o código Pix.', 'error');
        }
      });

      const receiptInput = root.querySelector('#input-receipt-file');
      const receiptLabel = root.querySelector('#receipt-file-label');
      receiptInput?.addEventListener('change', (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        if (f.size > MAX_RECEIPT_SIZE_BYTES) {
          showToast('Comprovante deve ter no máximo 5 MB.', 'error');
          return;
        }
        receiptFile = f;
        receiptLabel.textContent = `✓ ${f.name} (${formatBytes(f.size)})`;
      });

      root.querySelector('#form-submit-proof')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const btn = root.querySelector('#btn-send-proof');
        btn.disabled = true;
        btn.textContent = 'Enviando comprovante...';
        try {
          if (receiptFile) {
            await uploadFileInChunks({
              user: state.user,
              orderId,
              kind: 'receipt',
              file: receiptFile,
            });
          }
          await apiJson(state.user, `/api/videos/orders/${encodeURIComponent(orderId)}/submit-payment-proof`, {
            method: 'POST',
            body: JSON.stringify({ receiptNote: String(fd.get('receiptNote') || '').trim() }),
          });
          showToast('Aviso de pagamento enviado! Assim que a Yuuki confirmar, o vídeo libera automaticamente.');
          closeModal();
        } catch (err) {
          showToast(err?.message || 'Erro ao enviar comprovante.', 'error');
          btn.disabled = false;
          btn.textContent = '✓ Já fiz o pagamento — Enviar p/ Liberação';
        }
      });

      root.querySelector('#btn-sandbox-pay')?.addEventListener('click', async () => {
        try {
          await apiJson(state.user, `/api/videos/orders/${encodeURIComponent(orderId)}/sandbox-pay`, {
            method: 'POST',
            body: JSON.stringify({}),
          });
          showToast('Pagamento de teste confirmado! Download em HD liberado agora!');
          closeModal();
        } catch (err) {
          showToast(err?.message || 'Erro no pagamento de teste.', 'error');
        }
      });
    } catch (err) {
      showToast(err?.message || 'Erro ao carregar dados do pagamento.', 'error');
      closeModal();
    }
  }

  async function openBillingSettingsModal() {
    const state = getState();
    if (!requireAuth() || !state.isAdmin) return;
    const root = document.getElementById('modal-root');
    if (!root) return;

    document.body.style.overflow = 'hidden';
    const current = (await loadBillingSettings()) || state.billingSettings || {
      pixKey: '65564010000103',
      pixKeyType: 'cnpj',
      merchantName: 'YUUKI MARKETING EDUC',
      merchantCity: 'GUARULHOS',
      defaultPriceCents: 18000,
      paymentInstructions: '',
      defaultPaymentLink: '',
      sandboxInstantPayEnabled: true,
    };

    const priceVal = (Number(current.defaultPriceCents || 0) / 100).toFixed(2).replace('.', ',');

    root.innerHTML = `
      <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-lg p-5 sm:p-7 my-auto max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
            <div>
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] font-extrabold uppercase tracking-wider">
                Configurações Financeiras
              </span>
              <h2 class="mt-1.5 font-display text-xl font-extrabold text-[#0F172A]">Pix & Cobrança de Vídeos</h2>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer">✕</button>
          </div>

          <form id="modal-billing-form" class="mt-5 space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Tipo da Chave Pix</label>
                <select name="pixKeyType" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">
                  <option value="cnpj" ${current.pixKeyType === 'cnpj' ? 'selected' : ''}>CNPJ</option>
                  <option value="cpf" ${current.pixKeyType === 'cpf' ? 'selected' : ''}>CPF</option>
                  <option value="telefone" ${current.pixKeyType === 'telefone' ? 'selected' : ''}>Telefone / WhatsApp</option>
                  <option value="email" ${current.pixKeyType === 'email' ? 'selected' : ''}>E-mail</option>
                  <option value="aleatoria" ${current.pixKeyType === 'aleatoria' ? 'selected' : ''}>Chave aleatória</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Chave Pix *</label>
                <input name="pixKey" type="text" required value="${escapeHtml(current.pixKey || '')}" placeholder="65564010000103"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:bg-white focus:border-[#FF7314] focus:outline-none" />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Nome no Pix (até 25 letras)</label>
                <input name="merchantName" type="text" maxlength="25" value="${escapeHtml(current.merchantName || 'YUUKI MARKETING EDUC')}"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Cidade (até 15 letras)</label>
                <input name="merchantCity" type="text" maxlength="15" value="${escapeHtml(current.merchantCity || 'GUARULHOS')}"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Preço padrão por vídeo (R$)</label>
                <input name="defaultPriceBrl" type="text" value="${escapeHtml(priceVal)}" placeholder="180,00"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm font-bold" />
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0F172A] mb-1">Link de pagamento padrão (opcional)</label>
                <input name="defaultPaymentLink" type="url" value="${escapeHtml(current.defaultPaymentLink || '')}" placeholder="https://link.mercadopago..."
                  class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-[#0F172A] mb-1">Instruções na tela de pagamento</label>
              <textarea name="paymentInstructions" rows="2" maxlength="500"
                class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${escapeHtml(current.paymentInstructions || '')}</textarea>
            </div>

            <label class="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] cursor-pointer">
              <input name="sandboxInstantPayEnabled" type="checkbox" ${current.sandboxInstantPayEnabled ? 'checked' : ''} class="mt-0.5 w-4 h-4 accent-[#FF7314]" />
              <span class="text-xs text-[#0F172A] leading-relaxed">
                <strong>Ativar botão "Simular pagamento aprovado" (Modo Teste)</strong> — útil enquanto estamos testando em <code>plataforma-teste</code>; desmarque quando for cobrar clientes reais.
              </span>
            </label>

            <div class="pt-2 flex items-center justify-end gap-2.5">
              <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
              <button type="submit" class="btn-shine px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md cursor-pointer">
                Salvar configurações
              </button>
            </div>
          </form>
        </div>
      </div>
    `;

    root.querySelector('[data-modal-backdrop]')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget || e.target.closest('[data-close-modal]')) closeModal();
    });

    root.querySelector('#modal-billing-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      try {
        const res = await apiJson(state.user, '/api/admin/billing/settings', {
          method: 'PUT',
          body: JSON.stringify({
            pixKeyType: String(fd.get('pixKeyType') || 'cnpj'),
            pixKey: String(fd.get('pixKey') || '').trim(),
            merchantName: String(fd.get('merchantName') || '').trim(),
            merchantCity: String(fd.get('merchantCity') || '').trim(),
            defaultPriceCents: parseBrlToCents(fd.get('defaultPriceBrl')),
            defaultPaymentLink: String(fd.get('defaultPaymentLink') || '').trim(),
            paymentInstructions: String(fd.get('paymentInstructions') || '').trim(),
            sandboxInstantPayEnabled: fd.get('sandboxInstantPayEnabled') === 'on',
          }),
        });
        if (res.settings && onBillingUpdated) onBillingUpdated(res.settings);
        showToast('Configurações de Pix e cobrança salvas!');
        closeModal();
      } catch (err) {
        showToast(err?.message || 'Erro ao salvar configurações.', 'error');
      }
    });
  }

  function wireVideoStudioEvents({ setVideoFilter, getActiveOrders }) {
    const state = getState();

    document.querySelectorAll('[data-video-filter]').forEach((btn) => {
      btn.addEventListener('click', () => setVideoFilter(btn.dataset.videoFilter || 'all'));
    });

    document.querySelectorAll('[data-action="open-upload-video"]').forEach((btn) => {
      btn.addEventListener('click', () => openUploadRawVideoModal(btn.dataset.clientId || ''));
    });

    document.querySelectorAll('[data-action="open-billing-settings"]').forEach((btn) => {
      btn.addEventListener('click', () => openBillingSettingsModal());
    });

    document.querySelectorAll('[data-action="open-upload-final-video"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const order = getActiveOrders().find((o) => o.id === btn.dataset.id);
        if (order) openUploadFinalVideoModal(order);
      });
    });

    document.querySelectorAll('[data-action="video-play"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openVideoPlayerModal(btn.dataset.id, btn.dataset.kind, btn.dataset.title || '');
      });
    });

    document.querySelectorAll('[data-action="video-download"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        triggerVideoDownload(btn.dataset.id, btn.dataset.kind);
      });
    });

    document.querySelectorAll('[data-action="video-view-receipt"]').forEach((btn) => {
      btn.addEventListener('click', () => openReceiptViewer(btn.dataset.id));
    });

    document.querySelectorAll('[data-action="open-video-checkout"]').forEach((btn) => {
      btn.addEventListener('click', () => openCheckoutModal(btn.dataset.id));
    });

    document.querySelectorAll('[data-form="admin-video-order"]').forEach((form) => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!requireAuth() || !state.isAdmin) return;
        const fd = new FormData(form);
        try {
          await apiJson(state.user, `/api/videos/orders/${encodeURIComponent(form.dataset.id)}/admin`, {
            method: 'PATCH',
            body: JSON.stringify({
              status: String(fd.get('status') || ''),
              priceCents: parseBrlToCents(fd.get('priceBrl')),
              paymentLink: String(fd.get('paymentLink') || '').trim(),
              adminNotes: String(fd.get('adminNotes') || '').trim(),
            }),
          });
          showToast('Pedido de vídeo atualizado!');
        } catch (err) {
          showToast(err?.message || 'Erro ao atualizar pedido.', 'error');
        }
      });
    });

    document.querySelectorAll('[data-action="confirm-video-payment"]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!requireAuth() || !state.isAdmin) return;
        if (!window.confirm('Confirmar pagamento e liberar o download em HD para o cliente agora?')) return;
        try {
          await apiJson(state.user, `/api/videos/orders/${encodeURIComponent(btn.dataset.id)}/confirm-payment`, {
            method: 'POST',
            body: JSON.stringify({ waive: false }),
          });
          showToast('Pagamento confirmado! Vídeo final liberado em HD para o cliente.');
        } catch (err) {
          showToast(err?.message || 'Erro ao confirmar pagamento.', 'error');
        }
      });
    });

    document.querySelectorAll('[data-action="waive-video-payment"]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!requireAuth() || !state.isAdmin) return;
        if (!window.confirm('Liberar o vídeo final como cortesia (isento de pagamento)?')) return;
        try {
          await apiJson(state.user, `/api/videos/orders/${encodeURIComponent(btn.dataset.id)}/confirm-payment`, {
            method: 'POST',
            body: JSON.stringify({ waive: true }),
          });
          showToast('Vídeo liberado como cortesia!');
        } catch (err) {
          showToast(err?.message || 'Erro ao liberar cortesia.', 'error');
        }
      });
    });

    document.querySelectorAll('[data-action="reopen-video-payment"]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!requireAuth() || !state.isAdmin) return;
        if (!window.confirm('Bloquear novamente o download final e voltar para aguardando pagamento?')) return;
        try {
          await apiJson(state.user, `/api/videos/orders/${encodeURIComponent(btn.dataset.id)}/reopen-payment`, {
            method: 'POST',
            body: JSON.stringify({}),
          });
          showToast('Download bloqueado novamente.');
        } catch (err) {
          showToast(err?.message || 'Erro ao bloquear pedido.', 'error');
        }
      });
    });

    document.querySelectorAll('[data-action="delete-video-order"]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!requireAuth()) return;
        if (!window.confirm(`Excluir o pedido de vídeo "${btn.dataset.title || ''}" e os arquivos enviados?`)) return;
        try {
          await apiJson(state.user, `/api/videos/orders/${encodeURIComponent(btn.dataset.id)}`, {
            method: 'DELETE',
          });
          showToast('Pedido de vídeo excluído.');
        } catch (err) {
          showToast(err?.message || 'Erro ao excluir pedido.', 'error');
        }
      });
    });
  }

  return {
    loadBillingSettings,
    openUploadRawVideoModal,
    openUploadFinalVideoModal,
    openCheckoutModal,
    openBillingSettingsModal,
    wireVideoStudioEvents,
  };
}
