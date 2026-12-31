// Admin Hub for Public Freelance "Estúdio de Edições" Orders (studioOrders)
import { IS_GH_PAGES, STUDIO_URL, LOGO_URL, apiUrl, getAppOriginBase } from './runtime-config.js';

const CHUNK_SIZE_BYTES = 550 * 1024;
const MAX_VIDEO_SIZE_BYTES = 50 * 1024 * 1024;

export const STUDIO_ORDER_STATUS = {
  enviado: { label: 'Novo (Bruto enviado)', step: 1, cls: 'bg-sky-50 text-sky-700 border-sky-200' },
  em_edicao: { label: 'Em edição', step: 2, cls: 'bg-violet-50 text-violet-800 border-violet-200' },
  aguardando_pagamento: { label: 'Aguardando Pix', step: 3, cls: 'bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]' },
  pagamento_em_analise: { label: 'Comprovante p/ conferir', step: 3, cls: 'bg-amber-50 text-amber-800 border-amber-200' },
  liberado: { label: 'Liberado em HD', step: 4, cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  cancelado: { label: 'Cancelado', step: 0, cls: 'bg-slate-100 text-slate-600 border-slate-200' },
};

const PAYMENT_STATUS = {
  pendente: { label: 'Pendente', cls: 'bg-[#FFF5EE] text-[#C2410C] border-[#FFD7BA]' },
  aguardando_confirmacao: { label: 'Comprovante enviado', cls: 'bg-amber-50 text-amber-800 border-amber-200' },
  pago: { label: 'Pago', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  isento: { label: 'Cortesia', cls: 'bg-teal-50 text-teal-700 border-teal-200' },
};

const OBJECTIVES = {
  matriculas: 'Captação de Matrículas',
  vendas: 'Vendas / Captação',
  autoridade: 'Autoridade',
  evento: 'Evento / Cobertura',
  institucional: 'Institucional',
  anuncio: 'Criativo Ads',
};

const FORMATS = {
  reels: 'Reels / Shorts (9:16)',
  youtube: 'YouTube (16:9)',
  stories: 'Stories',
  ads: 'Anúncio',
};

const STYLES = {
  dinamico: 'Dinâmico c/ legendas',
  cinematografico: 'Cinematográfico',
  direto: 'Direto ao ponto',
  trend: 'Trend / Viral',
};

export const PREVIEW_STUDIO_ORDERS = [
  {
    id: 'prev-studio-1',
    trackingCode: 'YUK-4821AB',
    organizationName: 'Colégio Canadá',
    contactName: 'Fernanda Costa',
    segment: 'Escola / Colégio',
    whatsapp: '(11) 98888-1122',
    email: 'fernanda@colegiocanada.com.br',
    title: 'Reel Feira de Ciências & Robótica (Avulso)',
    objective: 'matriculas',
    format: 'reels',
    editStyle: 'dinamico',
    briefingNotes: 'Cortar pausas, destacar alunos no laboratório e colocar legenda chamativa convidando pais para agendar visita.',
    captionsRequested: true,
    musicPreference: 'Animada moderna',
    desiredDate: '2027-01-09',
    urgency: 'alta',
    rawSourceType: 'upload',
    rawFileName: 'feira_robotica_bruto.mp4',
    rawSizeBytes: 15200000,
    rawDurationSec: 54,
    hasFinalVideo: true,
    finalSourceType: 'upload',
    finalFileName: 'Canada_Feira_Final_HD.mp4',
    finalSizeBytes: 11200000,
    hasPreviewVideo: true,
    adminNotes: 'Edição pronta! Veja a prévia e faça o Pix para liberar o download em HD.',
    status: 'pagamento_em_analise',
    priceCents: 18000,
    paymentStatus: 'aguardando_confirmacao',
    paymentLink: '',
    pixTxId: 'YUK4821AB',
    receiptNote: 'Pix enviado via Nubank às 16:40.',
    hasReceiptFile: false,
  },
  {
    id: 'prev-studio-2',
    trackingCode: 'YUK-7319KL',
    organizationName: 'Clínica Odonto Sorriso',
    contactName: 'Dr. Rafael Mendes',
    segment: 'Empresa / Negócio',
    whatsapp: '(11) 97777-3344',
    email: 'contato@odontosorriso.com.br',
    title: 'Vídeo Institucional Apresentação da Clínica',
    objective: 'vendas',
    format: 'reels',
    editStyle: 'cinematografico',
    briefingNotes: 'Mostrar recepção, consultório e depoimento rápido com chamada para avaliação no WhatsApp.',
    captionsRequested: true,
    musicPreference: 'Clean corporativa',
    desiredDate: '2027-01-11',
    urgency: 'urgente',
    rawSourceType: 'link',
    rawExternalUrl: 'https://drive.google.com',
    hasFinalVideo: false,
    status: 'enviado',
    priceCents: 26000,
    paymentStatus: 'pendente',
    paymentLink: '',
    pixTxId: 'YUK7319KL',
    receiptNote: '',
    hasReceiptFile: false,
  },
];

export function formatBrl(cents) {
  return (Number(cents || 0) / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function parseBrlToCents(raw) {
  const cleaned = String(raw ?? '')
    .replace(/[R$\s]/g, '')
    .replace(/\./g, '')
    .replace(',', '.');
  const num = Number(cleaned);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.min(10000000, Math.round(num * 100));
}

function formatBytes(bytes) {
  const n = Number(bytes || 0);
  if (!n) return '';
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

function extractTsMs(ts, fallbackMs) {
  if (typeof fallbackMs === 'number' && Number.isFinite(fallbackMs) && fallbackMs > 0) return fallbackMs;
  if (!ts) return 0;
  if (typeof ts === 'number' && Number.isFinite(ts)) return ts;
  if (typeof ts.toMillis === 'function') return ts.toMillis();
  if (typeof ts.seconds === 'number') return ts.seconds * 1000;
  if (typeof ts._seconds === 'number') return ts._seconds * 1000;
  return 0;
}

function formatDateTimeBr(ms) {
  if (!ms) return '';
  try {
    return new Date(ms).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export function renderAdminStudioHub({
  orders,
  billingSettings,
  filterStatus = 'all',
  escapeHtml,
  formatDateBr,
}) {
  const list = filterStatus === 'all' ? orders : orders.filter((o) => o.status === filterStatus);
  const countNew = orders.filter((o) => o.status === 'enviado').length;
  const countEditing = orders.filter((o) => o.status === 'em_edicao').length;
  const countProof = orders.filter((o) => o.status === 'pagamento_em_analise').length;
  const countReleased = orders.filter((o) => o.status === 'liberado').length;
  const totalPaidCents = orders
    .filter((o) => o.paymentStatus === 'pago')
    .reduce((sum, o) => sum + Number(o.priceCents || 0), 0);
  const totalPendingCents = orders
    .filter((o) => o.status !== 'cancelado' && o.paymentStatus !== 'pago' && o.paymentStatus !== 'isento')
    .reduce((sum, o) => sum + Number(o.priceCents || 0), 0);

  return `
    <section class="space-y-5">
      <div class="relative overflow-hidden rounded-3xl bg-white border border-[#FFD7BA] shadow-sm p-5 sm:p-6 space-y-5">
        <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF7314] via-[#FB923C] to-[#FF7314]"></div>
        <img src="${LOGO_URL}" alt="" aria-hidden="true"
             class="hidden md:block pointer-events-none select-none absolute -right-8 -top-6 w-48 opacity-[0.06] rotate-12" />

        <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[11px] font-bold uppercase tracking-wider">
              <span class="w-1.5 h-1.5 rounded-full bg-[#FF7314]"></span>
              Estúdio de Edições (Avulsos / Freelance)
            </span>
            <h1 class="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              Pedidos Avulsos &amp; Recebimentos
            </h1>
            <p class="mt-1 text-xs sm:text-sm text-[#475569] max-w-2xl">
              Pedidos enviados pela aba pública <a href="${STUDIO_URL}" target="_blank" class="font-bold text-[#FF7314] hover:underline">/estudio</a>. Baixe o vídeo bruto, envie a edição final, confirme o Pix para liberar o download em HD e converta clientes avulsos em contrato mensal.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" data-action="refresh-studio-orders"
              class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] transition-colors cursor-pointer">
              ↻ Atualizar pedidos
            </button>
            <a href="${STUDIO_URL}" target="_blank" rel="noopener noreferrer"
              class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#0F172A] bg-white border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] transition-colors">
              Abrir página /estudio ↗
            </a>
            <button type="button" data-action="open-studio-billing"
              class="btn-shine px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] shadow-md shadow-[#FF7314]/25 cursor-pointer">
              ⚙ Configurar Pix &amp; Preços
            </button>
          </div>
        </div>

        <div class="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <p class="text-[11px] font-semibold text-[#64748B]">Novos / Em edição</p>
            <p class="mt-1 font-display text-lg sm:text-xl font-extrabold text-[#0F172A]">${countNew + countEditing}</p>
          </div>
          <div class="p-3.5 rounded-2xl ${countProof > 0 ? 'bg-amber-50 border-amber-300' : 'bg-[#FFF5EE] border-[#FFD7BA]'} border">
            <p class="text-[11px] font-semibold ${countProof > 0 ? 'text-amber-800' : 'text-[#C2410C]'}">Comprovantes p/ conferir</p>
            <p class="mt-1 font-display text-lg sm:text-xl font-extrabold ${countProof > 0 ? 'text-amber-700' : 'text-[#FF7314]'}">${countProof}</p>
          </div>
          <div class="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200">
            <p class="text-[11px] font-semibold text-emerald-700">Vídeos liberados</p>
            <p class="mt-1 font-display text-lg sm:text-xl font-extrabold text-emerald-800">${countReleased}</p>
          </div>
          <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <p class="text-[11px] font-semibold text-[#64748B]">Recebido (Avulsos)</p>
            <p class="mt-1 font-display text-base sm:text-lg font-extrabold text-[#0F172A]">
              ${escapeHtml(formatBrl(totalPaidCents))}
              ${totalPendingCents > 0 ? `<span class="block text-[11px] font-bold text-[#FF7314]">+ ${escapeHtml(formatBrl(totalPendingCents))} a receber</span>` : ''}
            </p>
          </div>
        </div>

        <div class="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-1.5">
            ${[
              ['all', `Todos (${orders.length})`],
              ['enviado', `Novos (${countNew})`],
              ['em_edicao', `Em edição (${countEditing})`],
              ['aguardando_pagamento', 'Aguardando Pix'],
              ['pagamento_em_analise', `Comprovantes (${countProof})`],
              ['liberado', `Liberados (${countReleased})`],
            ]
              .map(
                ([val, label]) => `
                  <button type="button" data-studio-admin-filter="${val}"
                    class="px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      filterStatus === val
                        ? 'bg-[#FF7314] text-white border-[#FF7314]'
                        : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314]'
                    }">
                    ${label}
                  </button>
                `
              )
              .join('')}
          </div>
          ${
            billingSettings?.pixKey
              ? `<span class="text-[11px] text-[#64748B] font-medium">Chave Pix: <strong class="text-[#0F172A]">${escapeHtml(billingSettings.pixKey)}</strong> • Padrão: <strong class="text-[#FF7314]">${escapeHtml(formatBrl(billingSettings.defaultPriceCents))}</strong></span>`
              : ''
          }
        </div>
      </div>

      ${
        list.length === 0
          ? `<div class="bg-white rounded-3xl border border-[#E2E8F0] p-10 text-center space-y-2">
               <h2 class="font-display text-lg font-extrabold text-[#0F172A]">Nenhum pedido freelance nesta etapa</h2>
               <p class="text-sm text-[#64748B]">Assim que uma escola ou empresa subir um vídeo em <strong>/estudio</strong>, o pedido aparecerá aqui em tempo real.</p>
             </div>`
          : `<div class="space-y-4">
               ${list.map((order) => renderAdminStudioOrderCard(order, { escapeHtml, formatDateBr })).join('')}
             </div>`
      }
    </section>
  `;
}

function renderAdminStudioOrderCard(order, { escapeHtml, formatDateBr }) {
  const st = STUDIO_ORDER_STATUS[order.status] || STUDIO_ORDER_STATUS.enviado;
  const paySt = PAYMENT_STATUS[order.paymentStatus] || PAYMENT_STATUS.pendente;
  const isUnlocked = order.status === 'liberado' && (order.paymentStatus === 'pago' || order.paymentStatus === 'isento');
  const priceInputVal = (Number(order.priceCents || 0) / 100).toFixed(2).replace('.', ',');
  const receivedAtLabel = formatDateTimeBr(extractTsMs(order.createdAt, order.createdAtMs));
  const finalUploadedLabel = formatDateTimeBr(extractTsMs(order.finalUploadedAt, order.finalUploadedAtMs));
  const clientConfirmedLabel = formatDateTimeBr(extractTsMs(order.deliveryConfirmedAt, order.deliveryConfirmedAtMs));

  return `
    <article class="bg-white rounded-3xl border ${
      order.status === 'pagamento_em_analise'
        ? 'border-amber-300 shadow-md'
        : isUnlocked
          ? 'border-emerald-200 shadow-sm'
          : 'border-[#E2E8F0] shadow-sm'
    } p-5 sm:p-6 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div class="space-y-2 min-w-0">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="px-2.5 py-0.5 rounded-full bg-[#0F172A] text-white text-[11px] font-mono font-extrabold">${escapeHtml(order.trackingCode)}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${st.cls}">${st.label}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${paySt.cls}">${paySt.label}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">${escapeHtml(order.segment || 'Avulso')}</span>
            ${
              clientConfirmedLabel
                ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-600 text-white">✅ Entrega confirmada pelo cliente</span>`
                : ''
            }
          </div>
          <h2 class="font-display text-lg sm:text-xl font-extrabold text-[#0F172A] leading-snug break-words">${escapeHtml(order.title)}</h2>
          <p class="text-xs text-[#475569]">
            <strong>${escapeHtml(order.organizationName)}</strong> &bull; ${escapeHtml(order.contactName)}
            &bull; WhatsApp: <strong>${escapeHtml(order.whatsapp)}</strong> &bull; ${escapeHtml(order.email)}
          </p>
          <p class="text-[11px] text-[#64748B]">
            ${escapeHtml(OBJECTIVES[order.objective] || order.objective)} &bull; ${escapeHtml(FORMATS[order.format] || order.format)} &bull; ${escapeHtml(STYLES[order.editStyle] || order.editStyle)}
            ${order.captionsRequested ? ' • Com legendas' : ''}
            ${receivedAtLabel ? ` • Recebido: <strong>${escapeHtml(receivedAtLabel)}</strong>` : ''}
            ${order.desiredDate ? ` • Prazo: <strong>${escapeHtml(formatDateBr(order.desiredDate))}</strong>` : ''}
          </p>
        </div>

        <div class="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0 p-3 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA]">
          <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#9A3412]">Valor avulso</span>
          <strong class="font-display text-lg font-extrabold text-[#FF7314]">${escapeHtml(formatBrl(order.priceCents))}</strong>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-7 space-y-3">
          <div class="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
            <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">Mini-briefing do contratante</p>
            <p class="text-xs sm:text-sm text-[#0F172A] leading-relaxed whitespace-pre-line">${escapeHtml(order.briefingNotes)}</p>
            ${order.musicPreference ? `<p class="text-[11px] text-[#64748B] pt-1"><strong>Música / Ref.:</strong> ${escapeHtml(order.musicPreference)}</p>` : ''}
          </div>

          <div class="p-3.5 rounded-2xl bg-white border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2.5">
            <div class="min-w-0 flex-1">
              <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">Link do vídeo bruto recebido</p>
              <p class="text-xs font-bold text-[#0F172A] mt-0.5 break-all">
                ${
                  order.rawSourceType === 'link'
                    ? escapeHtml(order.rawExternalUrl || 'Link externo (Drive / WeTransfer)')
                    : `${escapeHtml(order.rawFileName || 'video-bruto.mp4')}${order.rawSizeBytes ? ` • ${formatBytes(order.rawSizeBytes)}` : ''}`
                }
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 shrink-0">
              ${
                order.rawSourceType === 'link'
                  ? `<a href="${escapeHtml(order.rawExternalUrl)}" target="_blank" rel="noopener noreferrer"
                       class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white transition-colors">
                       Abrir link bruto ↗
                     </a>`
                  : `<button type="button" data-studio-admin-dl="${escapeHtml(order.id)}" data-kind="raw"
                       class="px-3 py-1.5 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white cursor-pointer">
                       ↓ Baixar vídeo bruto
                     </button>`
              }
            </div>
          </div>

          ${
            clientConfirmedLabel
              ? `<div class="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 space-y-1">
                   <p class="text-xs font-extrabold text-emerald-800">✅ Recebimento confirmado pelo cliente em ${escapeHtml(clientConfirmedLabel)}</p>
                   ${order.deliveryFeedback ? `<p class="text-xs text-emerald-950 italic">"${escapeHtml(order.deliveryFeedback)}"</p>` : ''}
                 </div>`
              : ''
          }

          <div class="flex flex-wrap items-center gap-2 pt-1">
            <button type="button" data-studio-admin-magic="${escapeHtml(order.id)}"
              class="px-3 py-2 rounded-xl text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FFD7BA] hover:text-[#FF7314] cursor-pointer">
              🔗 Copiar link do cliente
            </button>
            <button type="button" data-studio-admin-wa="${escapeHtml(order.id)}"
              class="px-3 py-2 rounded-xl text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer">
              Enviar link &amp; status no WhatsApp →
            </button>
            <button type="button" data-studio-admin-convert="${escapeHtml(order.id)}"
              class="px-3 py-2 rounded-xl text-xs font-bold text-[#C2410C] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer">
              + Converter em Cliente Mensal
            </button>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="h-full p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <div class="flex items-center justify-between gap-2">
              <p class="text-[11px] font-extrabold uppercase tracking-wider text-[#FF7314]">Entrega &amp; Liberação</p>
              ${
                order.hasFinalVideo
                  ? `<span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold">✓ Final entregue</span>`
                  : `<span class="px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-600 text-[10px] font-bold">Sem final</span>`
              }
            </div>

            ${
              order.hasFinalVideo
                ? `<div class="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-[11px] text-emerald-950 space-y-0.5">
                     <p class="font-extrabold text-emerald-800">✓ Vídeo final anexado${finalUploadedLabel ? ` em ${escapeHtml(finalUploadedLabel)}` : ''}</p>
                     ${order.finalFileName ? `<p class="break-all">${escapeHtml(order.finalFileName)}${order.finalSizeBytes ? ` • ${formatBytes(order.finalSizeBytes)}` : ''}</p>` : ''}
                   </div>`
                : ''
            }

            ${
              order.receiptNote || order.hasReceiptFile
                ? `<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
                     <p class="text-[11px] font-extrabold text-amber-900">Aviso / Comprovante do cliente:</p>
                     ${order.receiptNote ? `<p class="text-xs text-[#0F172A]">${escapeHtml(order.receiptNote)}</p>` : ''}
                     ${
                       order.hasReceiptFile
                         ? `<button type="button" data-studio-admin-receipt="${escapeHtml(order.id)}"
                              class="px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-amber-900 text-[11px] font-bold hover:bg-amber-100 cursor-pointer">
                              📎 Abrir comprovante
                            </button>`
                         : ''
                     }
                   </div>`
                : ''
            }

            <form data-form="admin-studio-order" data-id="${escapeHtml(order.id)}" class="space-y-2.5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label class="block text-[10px] font-bold text-[#64748B] mb-0.5">Etapa</label>
                  <select name="status" class="w-full px-2.5 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#0F172A]">
                    ${Object.entries(STUDIO_ORDER_STATUS)
                      .map(([k, v]) => `<option value="${k}" ${order.status === k ? 'selected' : ''}>${v.label}</option>`)
                      .join('')}
                  </select>
                </div>
                <div>
                  <label class="block text-[10px] font-bold text-[#64748B] mb-0.5">Valor (R$)</label>
                  <input name="priceBrl" type="text" value="${escapeHtml(priceInputVal)}"
                    class="w-full px-2.5 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#0F172A] focus:border-[#FF7314] focus:outline-none" />
                </div>
              </div>

              <div>
                <label class="block text-[10px] font-bold text-[#64748B] mb-0.5">Link de pagamento opcional (Cartão / Checkout)</label>
                <input name="paymentLink" type="text" value="${escapeHtml(order.paymentLink || '')}" placeholder="https://... (opcional além do Pix)"
                  class="w-full px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs text-[#0F172A] focus:border-[#FF7314] focus:outline-none" />
              </div>

              <div>
                <label class="block text-[10px] font-bold text-[#64748B] mb-0.5">Mensagem para o cliente</label>
                <textarea name="adminNotes" rows="2" maxlength="1200" placeholder="Ex: Edição pronta! Assista à prévia e faça o Pix para baixar em HD."
                  class="w-full px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs text-[#0F172A] focus:border-[#FF7314] focus:outline-none">${escapeHtml(order.adminNotes || '')}</textarea>
              </div>

              <button type="submit" class="w-full py-2 px-3 rounded-xl text-xs font-bold text-[#0F172A] bg-white border border-[#E2E8F0] hover:border-[#FF7314] hover:text-[#FF7314] cursor-pointer">
                Salvar alterações
              </button>
            </form>

            <div class="pt-2 border-t border-[#E2E8F0] space-y-2">
              <button type="button" data-studio-admin-upload-final="${escapeHtml(order.id)}"
                class="w-full py-2.5 px-3 rounded-xl text-xs font-bold text-[#FF7314] bg-[#FFF5EE] border border-[#FFD7BA] hover:bg-[#FF7314] hover:text-white transition-colors cursor-pointer">
                ${order.hasFinalVideo ? '↑ Substituir Vídeo Final Editado' : '↑ Enviar Vídeo Final Editado'}
              </button>

              ${
                isUnlocked
                  ? `<button type="button" data-studio-admin-reopen="${escapeHtml(order.id)}"
                       class="w-full py-2 px-3 rounded-xl text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 hover:bg-amber-100 cursor-pointer">
                       🔒 Bloquear download novamente
                     </button>`
                  : `<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                       <button type="button" data-studio-admin-confirm="${escapeHtml(order.id)}"
                         class="btn-shine py-2.5 px-3 rounded-xl text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 cursor-pointer">
                         ✓ Confirmar Pago e Liberar
                       </button>
                       <button type="button" data-studio-admin-waive="${escapeHtml(order.id)}"
                         class="py-2.5 px-3 rounded-xl text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200 hover:bg-teal-100 cursor-pointer">
                         Liberar Cortesia
                       </button>
                     </div>`
              }
            </div>
          </div>
        </div>
      </div>

      <div class="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
        <span class="text-[#94A3B8]">Ref Pix: ${escapeHtml(order.pixTxId || order.trackingCode)}</span>
        <button type="button" data-studio-admin-delete="${escapeHtml(order.id)}" data-title="${escapeHtml(order.title)}"
          class="font-semibold text-red-600 hover:text-red-800 cursor-pointer">
          Excluir pedido
        </button>
      </div>
    </article>
  `;
}

async function adminApiJson(user, url, options = {}) {
  if (!user) throw new Error('Faça login como administrador.');
  const token = await user.getIdToken();
  const resp = await fetch(apiUrl(url), {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });
  const body = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(body.error || `Erro (${resp.status}).`);
  return body;
}

async function sendAdminChunk({ token, orderId, file, index, totalChunks }) {
  const start = index * CHUNK_SIZE_BYTES;
  const end = Math.min(file.size, start + CHUNK_SIZE_BYTES);
  const buf = await file.slice(start, end).arrayBuffer();
  const resp = await fetch(
    apiUrl(`/api/studio/orders/${encodeURIComponent(orderId)}/chunk?kind=final&index=${index}&total=${totalChunks}`),
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/octet-stream', Authorization: `Bearer ${token}` },
      body: buf,
    }
  );
  const body = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(body.error || `Falha no bloco ${index + 1}/${totalChunks}.`);
  return body;
}

async function adminUploadFinalChunks({ user, orderId, file, onProgress }) {
  const token = await user.getIdToken();
  const totalChunks = Math.max(1, Math.ceil(file.size / CHUNK_SIZE_BYTES));
  let done = 0;
  const report = () => {
    done += 1;
    if (onProgress) onProgress(Math.round((done / totalChunks) * 100), done, totalChunks);
  };

  await sendAdminChunk({ token, orderId, file, index: 0, totalChunks });
  report();

  if (totalChunks > 1) {
    let nextIndex = 1;
    const concurrency = Math.min(3, totalChunks - 1);
    const worker = async () => {
      while (nextIndex < totalChunks) {
        const current = nextIndex;
        nextIndex += 1;
        await sendAdminChunk({ token, orderId, file, index: current, totalChunks });
        report();
      }
    };
    await Promise.all(Array.from({ length: concurrency }, () => worker()));
  }

  return adminApiJson(user, `/api/studio/orders/${encodeURIComponent(orderId)}/complete-upload`, {
    method: 'POST',
    body: JSON.stringify({ kind: 'final', fileName: file.name, mimeType: file.type || 'video/mp4' }),
  });
}

export function createAdminStudioController({
  getState,
  requireAuth,
  showToast,
  closeModal,
  escapeHtml,
  onBillingUpdated,
  onOrdersLoaded,
  onConvertToMonthlyClient,
}) {
  async function loadBillingSettings() {
    const state = getState();
    if (!state.user || !state.isAdmin) return null;
    try {
      const res = await adminApiJson(state.user, '/api/studio/admin/billing', { method: 'GET' });
      if (res.settings && onBillingUpdated) onBillingUpdated(res.settings);
      return res.settings;
    } catch {
      return null;
    }
  }

  async function loadStudioOrders(manual = false) {
    const state = getState();
    if (!state.user || !state.isAdmin) return null;
    try {
      const res = await adminApiJson(state.user, '/api/studio/admin/orders', { method: 'GET' });
      if (Array.isArray(res.orders) && onOrdersLoaded) {
        onOrdersLoaded(res.orders);
      }
      if (manual) {
        showToast(`${res.orders?.length || 0} pedido(s) carregado(s) do Estúdio!`);
      }
      return res.orders || [];
    } catch (err) {
      if (manual) showToast(err?.message || 'Erro ao atualizar pedidos.', 'error');
      return null;
    }
  }

  async function openBillingModal() {
    const state = getState();
    if (!requireAuth() || !state.isAdmin) return;
    const root = document.getElementById('modal-root');
    if (!root) return;
    document.body.style.overflow = 'hidden';

    const cur = (await loadBillingSettings()) || state.billingSettings || {
      pixKey: '65564010000103',
      pixKeyType: 'cnpj',
      merchantName: 'YUUKI MARKETING EDUC',
      merchantCity: 'GUARULHOS',
      defaultPriceCents: 12000,
      expressPriceCents: 18000,
      paymentInstructions: '',
      defaultPaymentLink: '',
      sandboxInstantPayEnabled: true,
    };

    const stdVal = (Number(cur.defaultPriceCents || 0) / 100).toFixed(2).replace('.', ',');
    const expVal = (Number(cur.expressPriceCents || 0) / 100).toFixed(2).replace('.', ',');

    root.innerHTML = `
      <div class="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto" data-modal-backdrop>
        <div class="bg-white rounded-3xl border border-[#FFD7BA] shadow-2xl w-full max-w-lg p-5 sm:p-7 my-auto max-h-[calc(100dvh-1.5rem)] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
            <div>
              <span class="inline-flex px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] font-extrabold uppercase tracking-wider">Estúdio de Edições</span>
              <h2 class="mt-1.5 font-display text-xl font-extrabold text-[#0F172A]">Pix &amp; Preços das Edições Avulsas</h2>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer">✕</button>
          </div>
          <form id="modal-studio-billing-form" class="mt-5 space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold mb-1">Tipo da Chave Pix</label>
                <select name="pixKeyType" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">
                  <option value="cnpj" ${cur.pixKeyType === 'cnpj' ? 'selected' : ''}>CNPJ</option>
                  <option value="cpf" ${cur.pixKeyType === 'cpf' ? 'selected' : ''}>CPF</option>
                  <option value="telefone" ${cur.pixKeyType === 'telefone' ? 'selected' : ''}>Telefone</option>
                  <option value="email" ${cur.pixKeyType === 'email' ? 'selected' : ''}>E-mail</option>
                  <option value="aleatoria" ${cur.pixKeyType === 'aleatoria' ? 'selected' : ''}>Aleatória</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold mb-1">Chave Pix *</label>
                <input name="pixKey" type="text" required value="${escapeHtml(cur.pixKey || '')}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold mb-1">Nome no Pix (até 25)</label>
                <input name="merchantName" type="text" maxlength="25" value="${escapeHtml(cur.merchantName || 'YUUKI MARKETING EDUC')}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
              </div>
              <div>
                <label class="block text-xs font-bold mb-1">Cidade (até 15)</label>
                <input name="merchantCity" type="text" maxlength="15" value="${escapeHtml(cur.merchantCity || 'GUARULHOS')}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold mb-1">Preço Padrão Avulso (R$)</label>
                <input name="defaultPriceBrl" type="text" value="${escapeHtml(stdVal)}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm font-bold" />
              </div>
              <div>
                <label class="block text-xs font-bold mb-1">Preço Urgente / Express (R$)</label>
                <input name="expressPriceBrl" type="text" value="${escapeHtml(expVal)}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm font-bold" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold mb-1">Link de pagamento padrão (opcional — Mercado Pago / Stripe)</label>
              <input name="defaultPaymentLink" type="text" value="${escapeHtml(cur.defaultPaymentLink || '')}" placeholder="https://..." class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
            </div>
            <div>
              <label class="block text-xs font-bold mb-1">Instruções na tela do Pix</label>
              <textarea name="paymentInstructions" rows="2" maxlength="500" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm">${escapeHtml(cur.paymentInstructions || '')}</textarea>
            </div>
            <label class="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] cursor-pointer">
              <input name="sandboxInstantPayEnabled" type="checkbox" ${cur.sandboxInstantPayEnabled ? 'checked' : ''} class="mt-0.5 w-4 h-4 accent-[#FF7314]" />
              <span class="text-xs text-[#0F172A] leading-relaxed"><strong>Modo Teste:</strong> exibir botão "Simular pagamento aprovado" no checkout (desmarque quando for cobrar clientes reais).</span>
            </label>
            <div class="pt-2 flex justify-end gap-2.5">
              <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
              <button type="submit" class="btn-shine px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Salvar</button>
            </div>
          </form>
        </div>
      </div>
    `;

    root.querySelector('[data-modal-backdrop]')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget || e.target.closest('[data-close-modal]')) closeModal();
    });

    root.querySelector('#modal-studio-billing-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      try {
        const res = await adminApiJson(state.user, '/api/studio/admin/billing', {
          method: 'PUT',
          body: JSON.stringify({
            pixKeyType: String(fd.get('pixKeyType') || 'cnpj'),
            pixKey: String(fd.get('pixKey') || '').trim(),
            merchantName: String(fd.get('merchantName') || '').trim(),
            merchantCity: String(fd.get('merchantCity') || '').trim(),
            defaultPriceCents: parseBrlToCents(fd.get('defaultPriceBrl')),
            expressPriceCents: parseBrlToCents(fd.get('expressPriceBrl')),
            defaultPaymentLink: String(fd.get('defaultPaymentLink') || '').trim(),
            paymentInstructions: String(fd.get('paymentInstructions') || '').trim(),
            sandboxInstantPayEnabled: fd.get('sandboxInstantPayEnabled') === 'on',
          }),
        });
        if (res.settings && onBillingUpdated) onBillingUpdated(res.settings);
        showToast('Configurações do Estúdio de Edições salvas!');
        closeModal();
      } catch (err) {
        showToast(err?.message || 'Erro ao salvar.', 'error');
      }
    });
  }

  function openUploadFinalModal(order) {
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
              <span class="inline-flex px-2.5 py-0.5 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-[10px] font-extrabold uppercase tracking-wider">Entrega Protegida por Pix</span>
              <h2 class="mt-1.5 font-display text-xl font-extrabold text-[#0F172A]">Enviar Vídeo Final Editado</h2>
              <p class="text-xs text-[#64748B] mt-0.5">${escapeHtml(order.trackingCode)} &bull; ${escapeHtml(order.title)} (${escapeHtml(order.organizationName)})</p>
            </div>
            <button type="button" data-close-modal class="p-2 rounded-xl text-[#475569] hover:bg-slate-100 cursor-pointer">✕</button>
          </div>

          <form id="modal-studio-final-form" class="mt-5 space-y-4">
            <div class="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <button type="button" data-fm="upload" class="py-2 px-3 rounded-xl text-xs font-bold bg-[#FF7314] text-white cursor-pointer">↑ Subir vídeo final (50 MB)</button>
              <button type="button" data-fm="link" class="py-2 px-3 rounded-xl text-xs font-bold text-[#475569] cursor-pointer">🔒 Link HD protegido</button>
            </div>

            <div id="sf-upload-box">
              <label class="flex flex-col items-center justify-center gap-2 p-5 rounded-2xl border-2 border-dashed border-[#FFD7BA] bg-[#FFF5EE]/50 hover:bg-[#FFF5EE] cursor-pointer text-center">
                <input id="sf-file" type="file" accept="video/mp4,video/quicktime,video/webm,video/*" class="hidden" />
                <span class="w-10 h-10 rounded-xl bg-white border border-[#FFD7BA] text-[#FF7314] flex items-center justify-center font-extrabold text-lg">↑</span>
                <p class="text-sm font-bold text-[#0F172A]">Escolher vídeo final editado (até 50 MB)</p>
                <p class="text-xs text-[#64748B]">Libera prévia com marca d'água e download HD somente após o Pix.</p>
                <p id="sf-meta" class="text-xs font-bold text-emerald-700 hidden"></p>
              </label>
            </div>

            <div id="sf-link-box" class="hidden space-y-3">
              <div>
                <label class="block text-xs font-bold mb-1">Link HD protegido (só libera ao cliente após pago) *</label>
                <input name="finalExternalUrl" type="text" placeholder="https://drive.google.com/..." class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
              </div>
              <div>
                <label class="block text-xs font-bold mb-1">Nome do arquivo exibido</label>
                <input name="finalFileName" type="text" value="${escapeHtml(`${order.title} — Final HD.mp4`)}" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm" />
              </div>
            </div>

            <div id="sf-prog" class="hidden p-3.5 rounded-2xl bg-[#FFF5EE] border border-[#FFD7BA] space-y-2">
              <div class="flex justify-between text-xs font-bold text-[#C2410C]">
                <span id="sf-prog-lbl">Enviando vídeo final...</span>
                <span id="sf-prog-pct">0%</span>
              </div>
              <div class="h-2 rounded-full bg-white overflow-hidden"><div id="sf-prog-bar" class="h-full bg-[#FF7314]" style="width:0%"></div></div>
            </div>

            <div class="pt-2 flex justify-end gap-2.5">
              <button type="button" data-close-modal class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#475569] cursor-pointer">Cancelar</button>
              <button id="sf-submit" type="submit" class="btn-shine px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-[#FF7314] hover:bg-[#E55F06] cursor-pointer">Salvar Arquivo Final</button>
            </div>
          </form>
        </div>
      </div>
    `;

    root.querySelector('[data-modal-backdrop]')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget || e.target.closest('[data-close-modal]')) closeModal();
    });

    const upBox = root.querySelector('#sf-upload-box');
    const lnBox = root.querySelector('#sf-link-box');
    root.querySelectorAll('[data-fm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        finalMode = btn.dataset.fm;
        root.querySelectorAll('[data-fm]').forEach((b) => {
          b.className =
            b.dataset.fm === finalMode
              ? 'py-2 px-3 rounded-xl text-xs font-bold bg-[#FF7314] text-white cursor-pointer'
              : 'py-2 px-3 rounded-xl text-xs font-bold text-[#475569] cursor-pointer';
        });
        upBox.classList.toggle('hidden', finalMode !== 'upload');
        lnBox.classList.toggle('hidden', finalMode !== 'link');
      });
    });

    root.querySelector('#sf-file')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      if (f.size > MAX_VIDEO_SIZE_BYTES) {
        showToast('Arquivo acima de 50 MB. Use a aba "Link HD protegido"!', 'error');
        return;
      }
      selectedFile = f;
      const meta = root.querySelector('#sf-meta');
      meta.textContent = `✓ ${f.name} (${formatBytes(f.size)})`;
      meta.classList.remove('hidden');
    });

    root.querySelector('#modal-studio-final-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const btn = root.querySelector('#sf-submit');
      btn.disabled = true;
      btn.textContent = 'Salvando...';
      try {
        if (finalMode === 'upload') {
          if (!selectedFile) throw new Error('Selecione o vídeo final.');
          root.querySelector('#sf-prog').classList.remove('hidden');
          await adminUploadFinalChunks({
            user: state.user,
            orderId: order.id,
            file: selectedFile,
            onProgress: (pct, cur, tot) => {
              root.querySelector('#sf-prog-lbl').textContent = `Subindo arquivo final (${cur}/${tot})...`;
              root.querySelector('#sf-prog-pct').textContent = `${pct}%`;
              root.querySelector('#sf-prog-bar').style.width = `${pct}%`;
            },
          });
        } else {
          const extUrl = String(fd.get('finalExternalUrl') || '').trim();
          const finalFileName = String(fd.get('finalFileName') || '').trim();
          if (!extUrl) throw new Error('Informe o link protegido do arquivo final.');
          await adminApiJson(state.user, `/api/studio/admin/orders/${encodeURIComponent(order.id)}`, {
            method: 'PATCH',
            body: JSON.stringify({ finalExternalUrl: extUrl, finalFileName }),
          });
        }
        showToast('Vídeo final salvo e entregue ao sistema! Agora você pode enviar o link no WhatsApp do cliente.');
        closeModal();
        loadStudioOrders(false);
      } catch (err) {
        showToast(err?.message || 'Erro ao enviar arquivo final.', 'error');
        btn.disabled = false;
        btn.textContent = 'Salvar Arquivo Final';
      }
    });
  }

  function wireEvents({ setFilter, getOrders }) {
    const state = getState();

    document.querySelectorAll('[data-studio-admin-filter]').forEach((btn) => {
      btn.addEventListener('click', () => setFilter(btn.dataset.studioAdminFilter || 'all'));
    });

    document.querySelectorAll('[data-action="refresh-studio-orders"]').forEach((btn) => {
      btn.addEventListener('click', () => loadStudioOrders(true));
    });

    document.querySelectorAll('[data-action="open-studio-billing"]').forEach((btn) => {
      btn.addEventListener('click', () => openBillingModal());
    });

    document.querySelectorAll('[data-studio-admin-upload-final]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const order = getOrders().find((o) => o.id === btn.dataset.studioAdminUploadFinal);
        if (order) openUploadFinalModal(order);
      });
    });

    document.querySelectorAll('[data-studio-admin-dl]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!requireAuth() || !state.isAdmin) return;
        try {
          const res = await adminApiJson(
            state.user,
            `/api/studio/orders/${encodeURIComponent(btn.dataset.studioAdminDl)}/access-token`,
            { method: 'POST', body: JSON.stringify({ kind: btn.dataset.kind || 'raw', download: true }) }
          );
          if (res.sourceType === 'link' && res.externalUrl) {
            window.open(res.externalUrl, '_blank', 'noopener,noreferrer');
            return;
          }
          const a = document.createElement('a');
          a.href = apiUrl(res.url);
          a.download = res.fileName || 'video.mp4';
          document.body.appendChild(a);
          a.click();
          a.remove();
          showToast('Download iniciado!');
        } catch (err) {
          showToast(err?.message || 'Erro ao baixar.', 'error');
        }
      });
    });

    document.querySelectorAll('[data-studio-admin-receipt]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!requireAuth() || !state.isAdmin) return;
        try {
          const res = await adminApiJson(
            state.user,
            `/api/studio/orders/${encodeURIComponent(btn.dataset.studioAdminReceipt)}/access-token`,
            { method: 'POST', body: JSON.stringify({ kind: 'receipt', download: false }) }
          );
          window.open(apiUrl(res.url), '_blank', 'noopener,noreferrer');
        } catch (err) {
          showToast(err?.message || 'Comprovante indisponível.', 'error');
        }
      });
    });

    document.querySelectorAll('[data-studio-admin-magic]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!requireAuth() || !state.isAdmin) return;
        try {
          const res = await adminApiJson(
            state.user,
            `/api/studio/admin/orders/${encodeURIComponent(btn.dataset.studioAdminMagic)}/magic-link`,
            { method: 'GET' }
          );
          const relPath = IS_GH_PAGES ? res.path.replace(/^\/estudio/, '/estudio.html') : res.path;
          const fullUrl = `${getAppOriginBase()}${relPath}`;
          await navigator.clipboard.writeText(fullUrl);
          showToast('Link direto do cliente copiado!');
        } catch (err) {
          showToast(err?.message || 'Erro ao gerar link.', 'error');
        }
      });
    });

    document.querySelectorAll('[data-studio-admin-wa]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!requireAuth() || !state.isAdmin) return;
        const order = getOrders().find((o) => o.id === btn.dataset.studioAdminWa);
        if (!order) return;
        try {
          const res = await adminApiJson(
            state.user,
            `/api/studio/admin/orders/${encodeURIComponent(order.id)}/magic-link`,
            { method: 'GET' }
          );
          const relPath = IS_GH_PAGES ? res.path.replace(/^\/estudio/, '/estudio.html') : res.path;
          const fullUrl = `${getAppOriginBase()}${relPath}`;
          const digits = String(order.whatsapp || '').replace(/\D/g, '');
          const phone = digits.startsWith('55') ? digits : `55${digits}`;
          const stLabel = (STUDIO_ORDER_STATUS[order.status] || STUDIO_ORDER_STATUS.enviado).label;
          const msg = `Olá ${order.contactName || ''}! Aqui é o Gabriel da Yuuki. Atualização do seu vídeo "${order.title}" (${order.trackingCode}): ${stLabel}.\n\nAcesse a prévia, Pix ou download em HD direto por aqui:\n${fullUrl}`;
          window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
        } catch (err) {
          showToast(err?.message || 'Erro ao montar mensagem WhatsApp.', 'error');
        }
      });
    });

    document.querySelectorAll('[data-studio-admin-convert]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const order = getOrders().find((o) => o.id === btn.dataset.studioAdminConvert);
        if (order && onConvertToMonthlyClient) onConvertToMonthlyClient(order);
      });
    });

    document.querySelectorAll('[data-form="admin-studio-order"]').forEach((form) => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!requireAuth() || !state.isAdmin) return;
        const fd = new FormData(form);
        try {
          await adminApiJson(state.user, `/api/studio/admin/orders/${encodeURIComponent(form.dataset.id)}`, {
            method: 'PATCH',
            body: JSON.stringify({
              status: String(fd.get('status') || ''),
              priceCents: parseBrlToCents(fd.get('priceBrl')),
              paymentLink: String(fd.get('paymentLink') || '').trim(),
              adminNotes: String(fd.get('adminNotes') || '').trim(),
            }),
          });
          showToast('Pedido avulso atualizado!');
          loadStudioOrders(false);
        } catch (err) {
          showToast(err?.message || 'Erro ao salvar.', 'error');
        }
      });
    });

    document.querySelectorAll('[data-studio-admin-confirm]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!requireAuth() || !state.isAdmin) return;
        if (!window.confirm('Confirmar pagamento e liberar o vídeo final em HD + CTA de contrato mensal?')) return;
        try {
          await adminApiJson(
            state.user,
            `/api/studio/admin/orders/${encodeURIComponent(btn.dataset.studioAdminConfirm)}/confirm-payment`,
            { method: 'POST', body: JSON.stringify({ waive: false }) }
          );
          showToast('Pago! Download em HD liberado para o cliente.');
          loadStudioOrders(false);
        } catch (err) {
          showToast(err?.message || 'Erro ao confirmar.', 'error');
        }
      });
    });

    document.querySelectorAll('[data-studio-admin-waive]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!requireAuth() || !state.isAdmin) return;
        if (!window.confirm('Liberar este vídeo avulso como cortesia?')) return;
        try {
          await adminApiJson(
            state.user,
            `/api/studio/admin/orders/${encodeURIComponent(btn.dataset.studioAdminWaive)}/confirm-payment`,
            { method: 'POST', body: JSON.stringify({ waive: true }) }
          );
          showToast('Vídeo liberado como cortesia!');
          loadStudioOrders(false);
        } catch (err) {
          showToast(err?.message || 'Erro ao liberar.', 'error');
        }
      });
    });

    document.querySelectorAll('[data-studio-admin-reopen]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!requireAuth() || !state.isAdmin) return;
        if (!window.confirm('Bloquear novamente o download final?')) return;
        try {
          await adminApiJson(
            state.user,
            `/api/studio/admin/orders/${encodeURIComponent(btn.dataset.studioAdminReopen)}/reopen-payment`,
            { method: 'POST', body: JSON.stringify({}) }
          );
          showToast('Download bloqueado novamente.');
          loadStudioOrders(false);
        } catch (err) {
          showToast(err?.message || 'Erro ao bloquear.', 'error');
        }
      });
    });

    document.querySelectorAll('[data-studio-admin-delete]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!requireAuth() || !state.isAdmin) return;
        if (!window.confirm(`Excluir o pedido avulso "${btn.dataset.title || ''}"?`)) return;
        try {
          await adminApiJson(
            state.user,
            `/api/studio/admin/orders/${encodeURIComponent(btn.dataset.studioAdminDelete)}`,
            { method: 'DELETE' }
          );
          showToast('Pedido excluído.');
          loadStudioOrders(false);
        } catch (err) {
          showToast(err?.message || 'Erro ao excluir.', 'error');
        }
      });
    });
  }

  return { loadBillingSettings, loadStudioOrders, openBillingModal, wireEvents };
}
