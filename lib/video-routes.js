import express from 'express';
import crypto from 'node:crypto';
import { FieldValue } from 'firebase-admin/firestore';
import { generatePixPayload, generatePixQrSvg } from './pix.js';

const MAX_VIDEO_BYTES = 25 * 1024 * 1024; // 25 MB direct upload in Firestore chunks
const MAX_RECEIPT_BYTES = 5 * 1024 * 1024; // 5 MB receipt image/PDF
const MAX_CHUNK_BYTES = 700 * 1024; // 700 KB per Firestore doc (well under 1 MiB limit)
const MAX_CHUNKS_VIDEO = 45;
const MAX_CHUNKS_RECEIPT = 10;

const ALLOWED_VIDEO_MIMES = new Set([
  'video/mp4',
  'video/quicktime',
  'video/webm',
  'video/x-m4v',
  'video/mpeg',
  'video/ogg',
  'application/octet-stream',
]);

const ALLOWED_RECEIPT_MIMES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'application/pdf',
  'application/octet-stream',
]);

const DEFAULT_BILLING_SETTINGS = {
  pixKey: '65564010000103',
  pixKeyType: 'cnpj',
  merchantName: 'YUUKI MARKETING EDUC',
  merchantCity: 'GUARULHOS',
  defaultPriceCents: 18000,
  paymentInstructions:
    'Faça o Pix usando o QR Code ou código Copia e Cola abaixo e clique em "Já fiz o pagamento" (com o comprovante) para liberarmos seu vídeo final em alta qualidade.',
  defaultPaymentLink: '',
  sandboxInstantPayEnabled: true,
};

const VALID_OBJECTIVES = new Set(['matriculas', 'autoridade', 'evento', 'institucional', 'aula']);
const VALID_FORMATS = new Set(['reels', 'youtube', 'stories', 'ads']);
const VALID_STYLES = new Set(['dinamico', 'cinematografico', 'direto', 'trend']);
const VALID_URGENCIES = new Set(['normal', 'alta', 'urgente']);
const VALID_STATUSES = new Set([
  'enviado',
  'em_edicao',
  'aguardando_pagamento',
  'pagamento_em_analise',
  'liberado',
  'cancelado',
]);
const VALID_PAYMENT_METHODS = new Set(['pix', 'link', 'ambos']);

function isValidHttpUrl(value, maxLen = 600) {
  const s = String(value || '').trim();
  if (!s || s.length > maxLen) return false;
  try {
    const parsed = new URL(s);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function sanitizeFileName(raw, fallback = 'video.mp4') {
  const cleaned = String(raw || '')
    .replace(/[/\\?%*:|"<>]/g, '_')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 180);
  return cleaned || fallback;
}

function chunkDocId(index) {
  return String(index).padStart(4, '0');
}

function makePixTxId() {
  return `YUUKI${crypto.randomBytes(5).toString('hex').toUpperCase()}`;
}

export function createVideoRouter({ adminAuth, adminDb, adminEmail }) {
  const router = express.Router();
  let cachedSigningKey = null;

  async function getSigningKey() {
    if (cachedSigningKey) return cachedSigningKey;
    const ref = adminDb.collection('_serverSecrets').doc('mediaSigningKey');
    const snap = await ref.get();
    if (snap.exists && typeof snap.data()?.key === 'string' && snap.data().key.length >= 32) {
      cachedSigningKey = snap.data().key;
      return cachedSigningKey;
    }
    const freshKey = crypto.randomBytes(32).toString('hex');
    await ref.set({ key: freshKey, createdAt: FieldValue.serverTimestamp() }, { merge: true });
    cachedSigningKey = freshKey;
    return cachedSigningKey;
  }

  function signStreamParams(secret, { orderId, kind, exp, dl, adm }) {
    const payload = `${orderId}|${kind}|${exp}|${dl ? '1' : '0'}|${adm ? '1' : '0'}`;
    return crypto.createHmac('sha256', secret).update(payload).digest('hex');
  }

  function safeEqualHex(a, b) {
    if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
    try {
      return crypto.timingSafeEqual(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
    } catch {
      return false;
    }
  }

  async function verifyCaller(req, res) {
    const authHeader = String(req.headers.authorization || '');
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    if (!match) {
      res.status(401).json({ error: 'Token de autenticação ausente.' });
      return null;
    }
    try {
      const decoded = await adminAuth.verifyIdToken(match[1]);
      const email = String(decoded.email || '').trim().toLowerCase();
      const emailVerified = Boolean(decoded.email_verified);
      if (!email || !emailVerified) {
        res.status(403).json({ error: 'Conta sem verificação ativa. Fale com a equipe Yuuki.' });
        return null;
      }
      return {
        uid: decoded.uid,
        email,
        name: String(decoded.name || '').trim(),
        isAdmin: email === adminEmail,
      };
    } catch (err) {
      const code = err?.code || '';
      if (code === 'auth/id-token-expired' || code === 'auth/argument-error') {
        res.status(401).json({ error: 'Sessão expirada. Faça login novamente.' });
        return null;
      }
      res.status(401).json({ error: 'Falha ao validar sessão.' });
      return null;
    }
  }

  async function getBillingSettings() {
    const snap = await adminDb.collection('platformSettings').doc('billing').get();
    if (!snap.exists) {
      return { ...DEFAULT_BILLING_SETTINGS };
    }
    return { ...DEFAULT_BILLING_SETTINGS, ...snap.data() };
  }

  async function loadOrderAndCheckAccess(orderId, caller, res) {
    if (!orderId || !/^[a-zA-Z0-9_-]{6,80}$/.test(orderId)) {
      res.status(400).json({ error: 'Identificador de pedido inválido.' });
      return null;
    }
    const orderRef = adminDb.collection('videoOrders').doc(orderId);
    const snap = await orderRef.get();
    if (!snap.exists) {
      res.status(404).json({ error: 'Pedido de vídeo não encontrado.' });
      return null;
    }
    const order = { id: snap.id, ...snap.data() };
    const isOwner = Boolean(order.clientEmail && order.clientEmail.toLowerCase() === caller.email);
    if (!caller.isAdmin) {
      if (!isOwner || !order.clientId) {
        res.status(403).json({ error: 'Você não tem permissão para acessar este pedido de vídeo.' });
        return null;
      }
      const parentSnap = await adminDb.collection('clients').doc(String(order.clientId)).get();
      if (!parentSnap.exists || String(parentSnap.data()?.clientEmail || '').toLowerCase() !== caller.email) {
        res.status(403).json({ error: 'Perfil de cliente não está mais vinculado a este pedido.' });
        return null;
      }
    }
    return { orderRef, order, isOwner };
  }

  async function deleteSubcollection(parentRef, subName) {
    const colRef = parentRef.collection(subName);
    const snap = await colRef.limit(200).get();
    if (snap.empty) return;
    const batch = adminDb.batch();
    snap.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
  }

  // ===========================
  // BILLING SETTINGS
  // ===========================

  router.get('/billing/settings', async (req, res) => {
    const caller = await verifyCaller(req, res);
    if (!caller) return;
    try {
      if (!caller.isAdmin) {
        const linked = await adminDb
          .collection('clients')
          .where('clientEmail', '==', caller.email)
          .limit(1)
          .get();
        if (linked.empty) {
          return res.status(403).json({ error: 'Acesso restrito a clientes ativos.' });
        }
      }
      const settings = await getBillingSettings();
      return res.json({ ok: true, settings });
    } catch {
      return res.status(500).json({ error: 'Não foi possível carregar configurações de pagamento.' });
    }
  });

  router.put('/admin/billing/settings', async (req, res) => {
    const caller = await verifyCaller(req, res);
    if (!caller) return;
    if (!caller.isAdmin) {
      return res.status(403).json({ error: 'Apenas o administrador pode alterar as configurações de pagamento.' });
    }

    try {
      const body = req.body || {};
      const pixKeyType = ['cnpj', 'cpf', 'telefone', 'email', 'aleatoria'].includes(body.pixKeyType)
        ? body.pixKeyType
        : 'cnpj';
      const pixKey = String(body.pixKey || '').trim().slice(0, 140);
      const merchantName = String(body.merchantName || 'YUUKI MARKETING EDUC').trim().slice(0, 25);
      const merchantCity = String(body.merchantCity || 'GUARULHOS').trim().slice(0, 15);
      const defaultPriceCents = Math.max(0, Math.min(10000000, Math.round(Number(body.defaultPriceCents) || 0)));
      const paymentInstructions = String(body.paymentInstructions || '').trim().slice(0, 500);
      const defaultPaymentLink = String(body.defaultPaymentLink || '').trim();
      const sandboxInstantPayEnabled = Boolean(body.sandboxInstantPayEnabled);

      if (defaultPaymentLink && !isValidHttpUrl(defaultPaymentLink)) {
        return res.status(400).json({ error: 'Link de pagamento padrão inválido. Use https://...' });
      }

      const payload = {
        pixKey,
        pixKeyType,
        merchantName: merchantName || 'YUUKI MARKETING EDUC',
        merchantCity: merchantCity || 'GUARULHOS',
        defaultPriceCents,
        paymentInstructions,
        defaultPaymentLink,
        sandboxInstantPayEnabled,
        updatedAt: FieldValue.serverTimestamp(),
      };

      await adminDb.collection('platformSettings').doc('billing').set(payload, { merge: true });
      return res.json({ ok: true, settings: { ...payload, updatedAt: null } });
    } catch {
      return res.status(500).json({ error: 'Erro ao salvar configurações de pagamento.' });
    }
  });

  // ===========================
  // CREATE VIDEO ORDER
  // ===========================

  router.post('/videos/orders', async (req, res) => {
    const caller = await verifyCaller(req, res);
    if (!caller) return;

    try {
      const body = req.body || {};
      let clientDoc = null;

      if (caller.isAdmin && body.clientId) {
        const snap = await adminDb.collection('clients').doc(String(body.clientId)).get();
        if (snap.exists) clientDoc = { id: snap.id, ...snap.data() };
      } else {
        const q = await adminDb
          .collection('clients')
          .where('clientEmail', '==', caller.email)
          .limit(1)
          .get();
        if (!q.empty) {
          clientDoc = { id: q.docs[0].id, ...q.docs[0].data() };
        }
      }

      if (!clientDoc) {
        return res.status(400).json({ error: 'Perfil de cliente não encontrado para vincular este vídeo.' });
      }

      const title = String(body.title || '').trim().slice(0, 140);
      if (!title) {
        return res.status(400).json({ error: 'Informe um título para o vídeo.' });
      }

      const rawSourceType = body.rawSourceType === 'link' ? 'link' : 'upload';
      const rawExternalUrl = String(body.rawExternalUrl || '').trim();
      const rawFileName = sanitizeFileName(body.rawFileName || '', 'video-bruto.mp4');
      const rawMimeType = ALLOWED_VIDEO_MIMES.has(body.rawMimeType) ? body.rawMimeType : 'video/mp4';
      const rawSizeBytes = Math.max(0, Math.round(Number(body.rawSizeBytes) || 0));
      const rawDurationSec = Math.max(0, Math.round(Number(body.rawDurationSec) || 0));

      if (rawSourceType === 'link') {
        if (!isValidHttpUrl(rawExternalUrl)) {
          return res.status(400).json({ error: 'Informe um link válido (Google Drive, WeTransfer, etc.) iniciando com https://.' });
        }
      } else {
        if (rawSizeBytes <= 0 || rawSizeBytes > MAX_VIDEO_BYTES) {
          return res.status(400).json({
            error: 'O arquivo de vídeo precisa ter entre 1 byte e 25 MB para envio direto. Para arquivos maiores, use a opção "Link do Drive / WeTransfer".',
          });
        }
      }

      const objective = VALID_OBJECTIVES.has(body.objective) ? body.objective : 'matriculas';
      const format = VALID_FORMATS.has(body.format) ? body.format : 'reels';
      const editStyle = VALID_STYLES.has(body.editStyle) ? body.editStyle : 'dinamico';
      const urgency = VALID_URGENCIES.has(body.urgency) ? body.urgency : 'normal';
      const briefingNotes = String(body.briefingNotes || '').trim().slice(0, 1500);
      const captionsRequested = body.captionsRequested !== false;
      const musicPreference = String(body.musicPreference || '').trim().slice(0, 160);
      const desiredDate =
        typeof body.desiredDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.desiredDate.trim())
          ? body.desiredDate.trim()
          : '';

      const billing = await getBillingSettings();
      const initialPriceCents =
        caller.isAdmin && Number.isFinite(Number(body.priceCents))
          ? Math.max(0, Math.min(10000000, Math.round(Number(body.priceCents))))
          : Number(billing.defaultPriceCents || 18000);

      const orderData = {
        clientId: clientDoc.id,
        clientName: clientDoc.name,
        clientEmail: String(clientDoc.clientEmail || '').trim().toLowerCase(),
        createdByUid: caller.uid,
        title,
        objective,
        format,
        editStyle,
        briefingNotes,
        captionsRequested,
        musicPreference,
        desiredDate,
        urgency,
        rawSourceType,
        rawFileName: rawSourceType === 'upload' ? rawFileName : '',
        rawMimeType: rawSourceType === 'upload' ? rawMimeType : '',
        rawSizeBytes: rawSourceType === 'upload' ? rawSizeBytes : 0,
        rawChunkCount: 0,
        rawUploadComplete: rawSourceType === 'link',
        rawDurationSec,
        rawExternalUrl: rawSourceType === 'link' ? rawExternalUrl : '',
        hasFinalVideo: false,
        finalSourceType: '',
        finalFileName: '',
        finalMimeType: '',
        finalSizeBytes: 0,
        finalChunkCount: 0,
        hasPreviewVideo: false,
        adminNotes: '',
        status: 'enviado',
        priceCents: initialPriceCents,
        paymentStatus: 'pendente',
        paymentMethod: billing.defaultPaymentLink ? 'ambos' : 'pix',
        paymentLink: billing.defaultPaymentLink || '',
        pixTxId: makePixTxId(),
        receiptNote: '',
        hasReceiptFile: false,
        receiptFileName: '',
        receiptMimeType: '',
        receiptSizeBytes: 0,
        receiptChunkCount: 0,
        paidAt: null,
        releasedAt: null,
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      };

      const ref = await adminDb.collection('videoOrders').add(orderData);
      return res.status(201).json({ ok: true, id: ref.id });
    } catch (err) {
      console.error('Error creating video order:', err?.message || err);
      return res.status(500).json({ error: 'Não foi possível criar o pedido de vídeo agora.' });
    }
  });

  // ===========================
  // CHUNKED BINARY UPLOAD (RAW / FINAL / RECEIPT)
  // ===========================

  router.post(
    '/videos/orders/:orderId/chunk',
    express.raw({ type: 'application/octet-stream', limit: '720kb' }),
    async (req, res) => {
      const caller = await verifyCaller(req, res);
      if (!caller) return;

      const access = await loadOrderAndCheckAccess(req.params.orderId, caller, res);
      if (!access) return;

      const kind = String(req.query.kind || '').trim();
      const index = Number(req.query.index);
      const totalChunks = Number(req.query.total);

      if (!['raw', 'final', 'receipt'].includes(kind)) {
        return res.status(400).json({ error: 'Tipo de upload inválido.' });
      }
      if (kind === 'final' && !caller.isAdmin) {
        return res.status(403).json({ error: 'Apenas o administrador pode enviar o vídeo final editado.' });
      }
      if (!Number.isInteger(index) || index < 0) {
        return res.status(400).json({ error: 'Índice do bloco inválido.' });
      }
      const maxChunks = kind === 'receipt' ? MAX_CHUNKS_RECEIPT : MAX_CHUNKS_VIDEO;
      if (!Number.isInteger(totalChunks) || totalChunks < 1 || totalChunks > maxChunks || index >= totalChunks) {
        return res.status(400).json({ error: 'Tamanho do arquivo excede o limite permitido.' });
      }

      const buf = Buffer.isBuffer(req.body) ? req.body : Buffer.from([]);
      if (buf.length === 0 || buf.length > MAX_CHUNK_BYTES) {
        return res.status(400).json({ error: 'Bloco binário vazio ou acima do limite permitido.' });
      }

      try {
        const subName = kind === 'raw' ? 'rawChunks' : kind === 'final' ? 'finalChunks' : 'receiptChunks';
        if (index === 0) {
          await deleteSubcollection(access.orderRef, subName);
        }
        await access.orderRef.collection(subName).doc(chunkDocId(index)).set({
          index,
          size: buf.length,
          data: buf,
          createdAt: FieldValue.serverTimestamp(),
        });
        return res.json({ ok: true, index, size: buf.length });
      } catch (err) {
        console.error('Chunk upload error:', err?.message || err);
        return res.status(500).json({ error: 'Erro ao gravar bloco do arquivo.' });
      }
    }
  );

  router.post('/videos/orders/:orderId/complete-upload', async (req, res) => {
    const caller = await verifyCaller(req, res);
    if (!caller) return;

    const access = await loadOrderAndCheckAccess(req.params.orderId, caller, res);
    if (!access) return;

    const body = req.body || {};
    const kind = String(body.kind || '').trim();
    if (!['raw', 'final', 'receipt'].includes(kind)) {
      return res.status(400).json({ error: 'Tipo de upload inválido.' });
    }
    if (kind === 'final' && !caller.isAdmin) {
      return res.status(403).json({ error: 'Apenas o administrador pode finalizar o envio do vídeo final.' });
    }

    try {
      const subName = kind === 'raw' ? 'rawChunks' : kind === 'final' ? 'finalChunks' : 'receiptChunks';
      const snap = await access.orderRef.collection(subName).get();
      if (snap.empty) {
        return res.status(400).json({ error: 'Nenhum bloco foi encontrado para este envio.' });
      }
      let totalSize = 0;
      snap.docs.forEach((d) => {
        totalSize += Number(d.data()?.size || 0);
      });
      const maxSize = kind === 'receipt' ? MAX_RECEIPT_BYTES : MAX_VIDEO_BYTES;
      if (totalSize <= 0 || totalSize > maxSize) {
        return res.status(400).json({ error: 'Tamanho total do arquivo inválido.' });
      }

      const fileName = sanitizeFileName(body.fileName || '', kind === 'receipt' ? 'comprovante.png' : 'video.mp4');
      const mimeSet = kind === 'receipt' ? ALLOWED_RECEIPT_MIMES : ALLOWED_VIDEO_MIMES;
      const mimeType = mimeSet.has(body.mimeType)
        ? body.mimeType
        : kind === 'receipt'
          ? 'image/png'
          : 'video/mp4';

      if (kind === 'raw') {
        await access.orderRef.update({
          rawSourceType: 'upload',
          rawFileName: fileName,
          rawMimeType: mimeType,
          rawSizeBytes: totalSize,
          rawChunkCount: snap.size,
          rawUploadComplete: true,
          updatedAt: FieldValue.serverTimestamp(),
        });
      } else if (kind === 'final') {
        await access.orderRef.collection('private').doc('final').set({
          sourceType: 'upload',
          fileName,
          mimeType,
          sizeBytes: totalSize,
          chunkCount: snap.size,
          externalUrl: '',
          updatedAt: FieldValue.serverTimestamp(),
        });
        const nextStatus =
          access.order.paymentStatus === 'pago' || access.order.paymentStatus === 'isento'
            ? 'liberado'
            : access.order.status === 'enviado' || access.order.status === 'em_edicao'
              ? 'aguardando_pagamento'
              : access.order.status;
        await access.orderRef.update({
          hasFinalVideo: true,
          finalSourceType: 'upload',
          finalFileName: fileName,
          finalMimeType: mimeType,
          finalSizeBytes: totalSize,
          finalChunkCount: snap.size,
          hasPreviewVideo: true,
          status: nextStatus,
          updatedAt: FieldValue.serverTimestamp(),
        });
      } else {
        await access.orderRef.update({
          hasReceiptFile: true,
          receiptFileName: fileName,
          receiptMimeType: mimeType,
          receiptSizeBytes: totalSize,
          receiptChunkCount: snap.size,
          updatedAt: FieldValue.serverTimestamp(),
        });
      }

      return res.json({ ok: true, kind, chunkCount: snap.size, totalSize });
    } catch (err) {
      console.error('Complete upload error:', err?.message || err);
      return res.status(500).json({ error: 'Não foi possível concluir o envio do arquivo.' });
    }
  });

  // ===========================
  // ADMIN ORDER MANAGEMENT & PAYWALL CONTROLS
  // ===========================

  router.patch('/videos/orders/:orderId/admin', async (req, res) => {
    const caller = await verifyCaller(req, res);
    if (!caller) return;
    if (!caller.isAdmin) {
      return res.status(403).json({ error: 'Apenas o administrador pode atualizar este pedido.' });
    }

    const access = await loadOrderAndCheckAccess(req.params.orderId, caller, res);
    if (!access) return;

    try {
      const body = req.body || {};
      const updates = { updatedAt: FieldValue.serverTimestamp() };

      if (body.status !== undefined) {
        if (!VALID_STATUSES.has(body.status)) {
          return res.status(400).json({ error: 'Status de produção inválido.' });
        }
        updates.status = body.status;
      }
      if (body.priceCents !== undefined) {
        updates.priceCents = Math.max(0, Math.min(10000000, Math.round(Number(body.priceCents) || 0)));
      }
      if (body.paymentMethod !== undefined && VALID_PAYMENT_METHODS.has(body.paymentMethod)) {
        updates.paymentMethod = body.paymentMethod;
      }
      if (body.paymentLink !== undefined) {
        const link = String(body.paymentLink || '').trim();
        if (link && !isValidHttpUrl(link)) {
          return res.status(400).json({ error: 'Link de pagamento inválido. Use https://...' });
        }
        updates.paymentLink = link;
      }
      if (body.adminNotes !== undefined) {
        updates.adminNotes = String(body.adminNotes || '').trim().slice(0, 1200);
      }

      // Optional protected final external URL (e.g. HD Google Drive / Vimeo / WeTransfer link)
      // Stored strictly in server-only subcollection private/final so unpaid clients cannot read it!
      if (body.finalExternalUrl !== undefined) {
        const extUrl = String(body.finalExternalUrl || '').trim();
        if (extUrl) {
          if (!isValidHttpUrl(extUrl)) {
            return res.status(400).json({ error: 'Link final protegido inválido. Use https://...' });
          }
          await access.orderRef.collection('private').doc('final').set(
            {
              sourceType: 'link',
              externalUrl: extUrl,
              fileName: sanitizeFileName(body.finalFileName || `${access.order.title}.mp4`, 'video-final.mp4'),
              updatedAt: FieldValue.serverTimestamp(),
            },
            { merge: true }
          );
          updates.hasFinalVideo = true;
          updates.finalSourceType = 'link';
          updates.finalFileName = sanitizeFileName(body.finalFileName || `${access.order.title} (HD)`, 'Vídeo Final HD');
          if (!updates.status && (access.order.status === 'enviado' || access.order.status === 'em_edicao')) {
            updates.status =
              access.order.paymentStatus === 'pago' || access.order.paymentStatus === 'isento'
                ? 'liberado'
                : 'aguardando_pagamento';
          }
        }
      }

      await access.orderRef.update(updates);
      return res.json({ ok: true });
    } catch (err) {
      console.error('Admin update order error:', err?.message || err);
      return res.status(500).json({ error: 'Erro ao atualizar o pedido.' });
    }
  });

  router.post('/videos/orders/:orderId/confirm-payment', async (req, res) => {
    const caller = await verifyCaller(req, res);
    if (!caller) return;
    if (!caller.isAdmin) {
      return res.status(403).json({ error: 'Apenas o administrador pode confirmar pagamentos e liberar vídeos.' });
    }

    const access = await loadOrderAndCheckAccess(req.params.orderId, caller, res);
    if (!access) return;

    try {
      const paymentStatus = req.body?.waive ? 'isento' : 'pago';
      await access.orderRef.update({
        paymentStatus,
        status: 'liberado',
        paidAt: FieldValue.serverTimestamp(),
        releasedAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      });
      return res.json({ ok: true, paymentStatus, status: 'liberado' });
    } catch {
      return res.status(500).json({ error: 'Erro ao confirmar pagamento.' });
    }
  });

  router.post('/videos/orders/:orderId/reopen-payment', async (req, res) => {
    const caller = await verifyCaller(req, res);
    if (!caller) return;
    if (!caller.isAdmin) {
      return res.status(403).json({ error: 'Apenas o administrador pode bloquear novamente o pedido.' });
    }

    const access = await loadOrderAndCheckAccess(req.params.orderId, caller, res);
    if (!access) return;

    try {
      await access.orderRef.update({
        paymentStatus: 'pendente',
        status: access.order.hasFinalVideo ? 'aguardando_pagamento' : 'em_edicao',
        paidAt: null,
        releasedAt: null,
        updatedAt: FieldValue.serverTimestamp(),
      });
      return res.json({ ok: true });
    } catch {
      return res.status(500).json({ error: 'Erro ao atualizar status de pagamento.' });
    }
  });

  // ===========================
  // CLIENT PAYMENT PROOF & SANDBOX TEST UNLOCK
  // ===========================

  router.post('/videos/orders/:orderId/submit-payment-proof', async (req, res) => {
    const caller = await verifyCaller(req, res);
    if (!caller) return;

    const access = await loadOrderAndCheckAccess(req.params.orderId, caller, res);
    if (!access) return;

    try {
      const receiptNote = String(req.body?.receiptNote || '').trim().slice(0, 500);
      if (access.order.paymentStatus === 'pago' || access.order.paymentStatus === 'isento') {
        return res.json({ ok: true, alreadyPaid: true });
      }
      await access.orderRef.update({
        receiptNote: receiptNote || access.order.receiptNote || 'Pagamento realizado pelo cliente (aguardando conferência).',
        paymentStatus: 'aguardando_confirmacao',
        status: 'pagamento_em_analise',
        updatedAt: FieldValue.serverTimestamp(),
      });
      return res.json({ ok: true });
    } catch {
      return res.status(500).json({ error: 'Não foi possível enviar o aviso de pagamento.' });
    }
  });

  router.post('/videos/orders/:orderId/sandbox-pay', async (req, res) => {
    const caller = await verifyCaller(req, res);
    if (!caller) return;

    const access = await loadOrderAndCheckAccess(req.params.orderId, caller, res);
    if (!access) return;

    try {
      const billing = await getBillingSettings();
      if (!billing.sandboxInstantPayEnabled) {
        return res.status(403).json({ error: 'O modo de pagamento simulado está desativado pelo administrador.' });
      }
      await access.orderRef.update({
        paymentStatus: 'pago',
        status: 'liberado',
        receiptNote: 'Pagamento confirmado instantaneamente (Modo Teste / Demonstração).',
        paidAt: FieldValue.serverTimestamp(),
        releasedAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      });
      return res.json({ ok: true, status: 'liberado' });
    } catch {
      return res.status(500).json({ error: 'Não foi possível concluir o pagamento de teste.' });
    }
  });

  // ===========================
  // DELETE VIDEO ORDER
  // ===========================

  router.delete('/videos/orders/:orderId', async (req, res) => {
    const caller = await verifyCaller(req, res);
    if (!caller) return;

    const access = await loadOrderAndCheckAccess(req.params.orderId, caller, res);
    if (!access) return;

    if (!caller.isAdmin && !(access.order.status === 'enviado' && access.order.paymentStatus === 'pendente')) {
      return res.status(403).json({ error: 'Só é possível excluir um envio antes do início da edição.' });
    }

    try {
      await deleteSubcollection(access.orderRef, 'rawChunks');
      await deleteSubcollection(access.orderRef, 'finalChunks');
      await deleteSubcollection(access.orderRef, 'receiptChunks');
      await deleteSubcollection(access.orderRef, 'private');
      await access.orderRef.delete();
      return res.json({ ok: true });
    } catch {
      return res.status(500).json({ error: 'Erro ao excluir pedido de vídeo.' });
    }
  });

  // ===========================
  // PIX QR CODE & PAYMENT INFO
  // ===========================

  router.get('/videos/orders/:orderId/payment-info', async (req, res) => {
    const caller = await verifyCaller(req, res);
    if (!caller) return;

    const access = await loadOrderAndCheckAccess(req.params.orderId, caller, res);
    if (!access) return;

    try {
      const billing = await getBillingSettings();
      const order = access.order;
      const amountCents = Number(order.priceCents || 0);
      const pixPayload = billing.pixKey
        ? generatePixPayload({
            pixKey: billing.pixKey,
            pixKeyType: billing.pixKeyType,
            merchantName: billing.merchantName,
            merchantCity: billing.merchantCity,
            amountCents,
            txid: order.pixTxId || 'YUUKI',
            description: `Video ${order.title}`.slice(0, 35),
          })
        : '';
      const pixQrSvg = pixPayload ? await generatePixQrSvg(pixPayload) : '';

      return res.json({
        ok: true,
        priceCents: amountCents,
        paymentStatus: order.paymentStatus,
        paymentMethod: order.paymentMethod || 'pix',
        paymentLink: order.paymentLink || billing.defaultPaymentLink || '',
        pixKey: billing.pixKey || '',
        pixKeyType: billing.pixKeyType || 'cnpj',
        merchantName: billing.merchantName || 'YUUKI MARKETING EDUC',
        pixTxId: order.pixTxId || '',
        pixPayload,
        pixQrSvg,
        paymentInstructions: billing.paymentInstructions || '',
        sandboxInstantPayEnabled: Boolean(billing.sandboxInstantPayEnabled),
      });
    } catch (err) {
      console.error('Payment info error:', err?.message || err);
      return res.status(500).json({ error: 'Erro ao gerar dados de pagamento Pix.' });
    }
  });

  // ===========================
  // SIGNED MEDIA ACCESS TOKEN (SERVER-SIDE PAYWALL ENFORCEMENT!)
  // ===========================

  router.post('/videos/orders/:orderId/access-token', async (req, res) => {
    const caller = await verifyCaller(req, res);
    if (!caller) return;

    const access = await loadOrderAndCheckAccess(req.params.orderId, caller, res);
    if (!access) return;

    const kind = String(req.body?.kind || '').trim();
    const download = Boolean(req.body?.download);
    if (!['raw', 'preview', 'final', 'receipt'].includes(kind)) {
      return res.status(400).json({ error: 'Tipo de mídia inválido.' });
    }

    const order = access.order;

    // STRICT SERVER-SIDE PAYWALL for final HD video / final HD link
    if (kind === 'final') {
      const unlocked =
        caller.isAdmin ||
        (order.status === 'liberado' && (order.paymentStatus === 'pago' || order.paymentStatus === 'isento'));
      if (!unlocked) {
        return res.status(402).json({
          error: 'Pagamento pendente. O download em HD é liberado automaticamente assim que o pagamento for confirmado.',
        });
      }
      if (!order.hasFinalVideo) {
        return res.status(404).json({ error: 'O vídeo final ainda não foi enviado pela equipe Yuuki.' });
      }
      const privSnap = await access.orderRef.collection('private').doc('final').get();
      const priv = privSnap.exists ? privSnap.data() : {};
      if (priv.sourceType === 'link' && priv.externalUrl) {
        return res.json({
          ok: true,
          sourceType: 'link',
          externalUrl: priv.externalUrl,
          fileName: priv.fileName || order.finalFileName || 'video-final.mp4',
        });
      }
    }

    if (kind === 'raw') {
      if (order.rawSourceType === 'link' && order.rawExternalUrl) {
        return res.json({ ok: true, sourceType: 'link', externalUrl: order.rawExternalUrl });
      }
      if (!order.rawUploadComplete || !order.rawChunkCount) {
        return res.status(404).json({ error: 'Arquivo de vídeo bruto não encontrado.' });
      }
    }

    if (kind === 'preview') {
      if (!order.hasFinalVideo || order.finalSourceType !== 'upload' || !order.finalChunkCount) {
        return res.status(404).json({ error: 'Prévia em vídeo não disponível para este pedido.' });
      }
    }

    if (kind === 'receipt' && (!order.hasReceiptFile || !order.receiptChunkCount)) {
      return res.status(404).json({ error: 'Comprovante não encontrado.' });
    }

    try {
      const secret = await getSigningKey();
      const exp = Date.now() + 10 * 60 * 1000; // 10 minutes
      const dlFlag = kind === 'preview' ? false : download;
      const admFlag = caller.isAdmin;
      const sig = signStreamParams(secret, {
        orderId: order.id,
        kind,
        exp,
        dl: dlFlag,
        adm: admFlag,
      });
      const streamUrl = `/api/videos/orders/${encodeURIComponent(order.id)}/stream/${kind}?exp=${exp}&dl=${
        dlFlag ? '1' : '0'
      }&adm=${admFlag ? '1' : '0'}&sig=${sig}`;
      return res.json({
        ok: true,
        sourceType: 'stream',
        url: streamUrl,
        fileName:
          kind === 'final'
            ? order.finalFileName || 'video-final.mp4'
            : kind === 'raw'
              ? order.rawFileName || 'video-bruto.mp4'
              : kind === 'receipt'
                ? order.receiptFileName || 'comprovante.png'
                : 'previa.mp4',
      });
    } catch {
      return res.status(500).json({ error: 'Erro ao gerar link temporário de acesso.' });
    }
  });

  // ===========================
  // RANGE-CAPABLE BINARY STREAMER (SERVES CHUNKS FROM FIRESTORE)
  // ===========================

  router.get('/videos/orders/:orderId/stream/:kind', async (req, res) => {
    const orderId = String(req.params.orderId || '');
    const kind = String(req.params.kind || '');
    const exp = Number(req.query.exp || 0);
    const dl = req.query.dl === '1';
    const adm = req.query.adm === '1';
    const sig = String(req.query.sig || '');

    if (!['raw', 'preview', 'final', 'receipt'].includes(kind)) {
      return res.status(400).send('Invalid media kind');
    }
    if (!Number.isFinite(exp) || Date.now() > exp) {
      return res.status(401).send('Access link expired');
    }

    try {
      const secret = await getSigningKey();
      const expected = signStreamParams(secret, { orderId, kind, exp, dl, adm });
      if (!safeEqualHex(sig, expected)) {
        return res.status(403).send('Invalid signature');
      }

      const orderRef = adminDb.collection('videoOrders').doc(orderId);
      const orderSnap = await orderRef.get();
      if (!orderSnap.exists) {
        return res.status(404).send('Order not found');
      }
      const order = orderSnap.data();

      // Re-verify live paywall state on every final download/stream request!
      if (kind === 'final' && !adm) {
        const unlocked =
          order.status === 'liberado' && (order.paymentStatus === 'pago' || order.paymentStatus === 'isento');
        if (!unlocked) {
          return res.status(402).send('Payment required');
        }
      }

      const subName =
        kind === 'raw' ? 'rawChunks' : kind === 'receipt' ? 'receiptChunks' : 'finalChunks';
      const totalSize = Number(
        kind === 'raw'
          ? order.rawSizeBytes
          : kind === 'receipt'
            ? order.receiptSizeBytes
            : order.finalSizeBytes
      );
      const mimeType =
        (kind === 'raw'
          ? order.rawMimeType
          : kind === 'receipt'
            ? order.receiptMimeType
            : order.finalMimeType) || 'application/octet-stream';
      const fileName = sanitizeFileName(
        kind === 'raw'
          ? order.rawFileName
          : kind === 'receipt'
            ? order.receiptFileName
            : order.finalFileName,
        'arquivo-yuuki.mp4'
      );

      if (!totalSize || totalSize <= 0) {
        return res.status(404).send('Media empty');
      }

      // Fetch chunk index metadata ordered by index
      const chunksSnap = await orderRef.collection(subName).orderBy('index', 'asc').get();
      if (chunksSnap.empty) {
        return res.status(404).send('Media chunks not found');
      }

      const chunks = chunksSnap.docs.map((d) => {
        const data = d.data();
        const buf = Buffer.isBuffer(data.data) ? data.data : Buffer.from(data.data || []);
        return buf;
      });
      const fullBuffer = Buffer.concat(chunks);
      const actualSize = fullBuffer.length;

      res.setHeader('Content-Type', mimeType);
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Cache-Control', 'no-store, max-age=0');
      res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
      if (dl && kind !== 'preview') {
        res.setHeader('Content-Disposition', `attachment; filename="${fileName.replace(/"/g, '')}"`);
      } else {
        res.setHeader('Content-Disposition', `inline; filename="${fileName.replace(/"/g, '')}"`);
      }

      const rangeHeader = req.headers.range;
      if (rangeHeader && /^bytes=\d*-\d*$/.test(rangeHeader)) {
        const [startStr, endStr] = rangeHeader.replace(/^bytes=/, '').split('-');
        let start = startStr ? Number(startStr) : 0;
        let end = endStr ? Number(endStr) : actualSize - 1;
        if (!startStr && endStr) {
          start = Math.max(0, actualSize - Number(endStr));
          end = actualSize - 1;
        }
        start = Math.max(0, Math.min(start, actualSize - 1));
        end = Math.max(start, Math.min(end, actualSize - 1));

        const slice = fullBuffer.subarray(start, end + 1);
        res.status(206);
        res.setHeader('Content-Range', `bytes ${start}-${end}/${actualSize}`);
        res.setHeader('Content-Length', String(slice.length));
        return res.end(slice);
      }

      res.setHeader('Content-Length', String(actualSize));
      return res.status(200).end(fullBuffer);
    } catch (err) {
      console.error('Stream media error:', err?.message || err);
      return res.status(500).send('Error streaming media');
    }
  });

  return router;
}
