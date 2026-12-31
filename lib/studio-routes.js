import express from 'express';
import crypto from 'node:crypto';
import { FieldValue } from 'firebase-admin/firestore';
import { generatePixPayload, generatePixQrSvg } from './pix.js';
import { createStudioEmailer } from './studio-email.js';

const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB direct chunked upload
const MAX_RECEIPT_BYTES = 5 * 1024 * 1024; // 5 MB receipt upload
const MAX_CHUNK_BYTES = 700 * 1024; // 700 KB per Firestore doc
const MAX_CHUNKS_VIDEO = 100;
const MAX_CHUNKS_RECEIPT = 10;

const ALLOWED_VIDEO_MIMES = new Set([
  'video/mp4',
  'video/quicktime',
  'video/webm',
  'video/x-m4v',
  'video/mpeg',
  'video/ogg',
  'video/3gpp',
  'video/x-matroska',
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
  expressPriceCents: 26000,
  paymentInstructions:
    'Faça o Pix usando o QR Code ou código Copia e Cola abaixo e clique em "Já fiz o pagamento" (anexando o comprovante) para liberarmos seu vídeo final em HD.',
  defaultPaymentLink: '',
  sandboxInstantPayEnabled: false,
};

const VALID_SEGMENTS = new Set([
  'Escola / Colégio',
  'Cursinho / Faculdade',
  'Empresa / Negócio',
  'Professor / Criador',
  'Outro',
]);
const VALID_OBJECTIVES = new Set(['vendas', 'matriculas', 'autoridade', 'evento', 'institucional', 'anuncio']);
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

function normalizeHttpUrl(value) {
  let s = String(value || '').trim();
  if (!s) return '';
  if (!/^https?:\/\//i.test(s) && /^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(s)) {
    s = `https://${s}`;
  }
  return s;
}

function isValidHttpUrl(value, maxLen = 600) {
  const s = normalizeHttpUrl(value);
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

function makeTrackingCode() {
  const num = crypto.randomInt(1000, 9999);
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const c1 = chars[crypto.randomInt(0, chars.length)];
  const c2 = chars[crypto.randomInt(0, chars.length)];
  return `YUK-${num}${c1}${c2}`;
}

function makePixTxId(trackingCode) {
  return String(trackingCode || '')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 20) || `YUUKI${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
}

function sha256Hex(value) {
  return crypto.createHash('sha256').update(String(value || '')).digest('hex');
}

function safeEqualHex(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
  } catch {
    return false;
  }
}

function digitsOnly(str) {
  return String(str || '').replace(/\D/g, '');
}

function serializeTimestamp(ts) {
  if (!ts) return null;
  if (typeof ts.toMillis === 'function') return ts.toMillis();
  if (typeof ts._seconds === 'number') return ts._seconds * 1000;
  if (typeof ts === 'number' && Number.isFinite(ts)) return ts;
  return null;
}

function sanitizeOrderForClient(id, data) {
  return {
    id,
    trackingCode: data.trackingCode || '',
    organizationName: data.organizationName || '',
    contactName: data.contactName || '',
    segment: data.segment || '',
    whatsappMasked: data.whatsapp ? `****-${digitsOnly(data.whatsapp).slice(-4)}` : '',
    title: data.title || '',
    objective: data.objective || 'autoridade',
    format: data.format || 'reels',
    editStyle: data.editStyle || 'dinamico',
    briefingNotes: data.briefingNotes || '',
    captionsRequested: data.captionsRequested !== false,
    musicPreference: data.musicPreference || '',
    desiredDate: data.desiredDate || '',
    urgency: data.urgency || 'normal',
    rawSourceType: data.rawSourceType || 'upload',
    rawFileName: data.rawFileName || '',
    rawSizeBytes: Number(data.rawSizeBytes || 0),
    rawUploadComplete: Boolean(data.rawUploadComplete),
    rawDurationSec: Number(data.rawDurationSec || 0),
    rawExternalUrl: data.rawSourceType === 'link' ? data.rawExternalUrl || '' : '',
    hasFinalVideo: Boolean(data.hasFinalVideo),
    finalSourceType: data.finalSourceType || '',
    finalFileName: data.finalFileName || '',
    finalSizeBytes: Number(data.finalSizeBytes || 0),
    hasPreviewVideo: Boolean(data.hasPreviewVideo),
    adminNotes: data.adminNotes || '',
    status: data.status || 'enviado',
    priceCents: Number(data.priceCents || 0),
    paymentStatus: data.paymentStatus || 'pendente',
    paymentLink: data.paymentLink || '',
    pixTxId: data.pixTxId || '',
    receiptNote: data.receiptNote || '',
    hasReceiptFile: Boolean(data.hasReceiptFile),
    receiptFileName: data.receiptFileName || '',
    deliveryConfirmedAtMs: serializeTimestamp(data.deliveryConfirmedAt),
    deliveryFeedback: data.deliveryFeedback || '',
    finalUploadedAtMs: serializeTimestamp(data.finalUploadedAt),
    createdAtMs: serializeTimestamp(data.createdAt) || Date.now(),
    updatedAtMs: serializeTimestamp(data.updatedAt) || Date.now(),
    paidAtMs: serializeTimestamp(data.paidAt),
    releasedAtMs: serializeTimestamp(data.releasedAt),
  };
}

// Simple in-memory sliding-window rate limiter for public lookup/create routes
function createRateLimiter(maxHits, windowMs) {
  const buckets = new Map();
  return (req, res, next) => {
    const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown')
      .split(',')[0]
      .trim();
    const now = Date.now();
    const entry = buckets.get(ip) || [];
    const recent = entry.filter((t) => now - t < windowMs);
    if (recent.length >= maxHits) {
      return res.status(429).json({ error: 'Muitas tentativas em sequência. Aguarde um minuto e tente novamente.' });
    }
    recent.push(now);
    buckets.set(ip, recent);
    if (buckets.size > 2000) {
      for (const [k, v] of buckets.entries()) {
        if (!v.some((t) => now - t < windowMs)) buckets.delete(k);
      }
    }
    return next();
  };
}

export function createStudioRouter({ adminAuth, adminDb, adminEmail }) {
  const router = express.Router();
  const emailer = createStudioEmailer({ adminEmail });
  let cachedSigningKey = null;

  const createOrderLimit = createRateLimiter(12, 10 * 60 * 1000);
  const lookupOrderLimit = createRateLimiter(25, 10 * 60 * 1000);

  function getRequestBaseUrl(req) {
    const origin = String(req.headers.origin || '').trim();
    if (origin === 'https://okunogabriel.github.io') {
      return 'https://okunogabriel.github.io/agencia-yuuki';
    }
    const proto = String(req.headers['x-forwarded-proto'] || req.protocol || 'https').split(',')[0].trim();
    const host = String(req.headers['x-forwarded-host'] || req.get('host') || '').split(',')[0].trim();
    return host ? `${proto}://${host}` : 'https://okunogabriel.github.io/agencia-yuuki';
  }

  async function buildOrderMagicUrl(req, orderRef, trackingCode, knownAccessKey = '') {
    const baseUrl = getRequestBaseUrl(req);
    const studioPath = baseUrl.includes('github.io') ? '/estudio.html' : '/estudio';
    let key = knownAccessKey;
    if (!key) {
      try {
        const authSnap = await orderRef.collection('private').doc('auth').get();
        key = authSnap.exists ? String(authSnap.data()?.accessKey || '') : '';
      } catch {
        key = '';
      }
    }
    return key
      ? `${baseUrl}${studioPath}?codigo=${encodeURIComponent(trackingCode)}&chave=${encodeURIComponent(key)}`
      : `${baseUrl}${studioPath}?codigo=${encodeURIComponent(trackingCode)}`;
  }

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

  function signStudioSession(secret, orderId, exp) {
    const payload = `studio-session|${orderId}|${exp}`;
    const sig = crypto.createHmac('sha256', secret).update(payload).digest('hex');
    return `${orderId}.${exp}.${sig}`;
  }

  function verifyStudioSession(secret, token, expectedOrderId) {
    const parts = String(token || '').split('.');
    if (parts.length !== 3) return false;
    const [orderId, expStr, sig] = parts;
    const exp = Number(expStr);
    if (!orderId || orderId !== expectedOrderId || !Number.isFinite(exp) || Date.now() > exp) {
      return false;
    }
    const expected = crypto.createHmac('sha256', secret).update(`studio-session|${orderId}|${exp}`).digest('hex');
    return safeEqualHex(sig, expected);
  }

  function signStreamParams(secret, { orderId, kind, exp, dl, adm }) {
    const payload = `studio-stream|${orderId}|${kind}|${exp}|${dl ? '1' : '0'}|${adm ? '1' : '0'}`;
    return crypto.createHmac('sha256', secret).update(payload).digest('hex');
  }

  async function tryVerifyAdmin(req) {
    const authHeader = String(req.headers.authorization || '');
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    if (!match) return null;
    try {
      const decoded = await adminAuth.verifyIdToken(match[1]);
      const email = String(decoded.email || '').trim().toLowerCase();
      if (decoded.email_verified && email === adminEmail) {
        return { uid: decoded.uid, email, isAdmin: true };
      }
      return null;
    } catch {
      return null;
    }
  }

  async function requireAdmin(req, res) {
    const admin = await tryVerifyAdmin(req);
    if (!admin) {
      res.status(403).json({ error: 'Acesso restrito ao administrador da Yuuki.' });
      return null;
    }
    return admin;
  }

  async function verifyOrderAccess(req, res, orderId) {
    if (!orderId || !/^[a-zA-Z0-9_-]{6,80}$/.test(orderId)) {
      res.status(400).json({ error: 'Identificador de pedido inválido.' });
      return null;
    }

    const orderRef = adminDb.collection('studioOrders').doc(orderId);
    const snap = await orderRef.get();
    if (!snap.exists) {
      res.status(404).json({ error: 'Pedido de edição não encontrado.' });
      return null;
    }
    const order = { id: snap.id, ...snap.data() };

    const admin = await tryVerifyAdmin(req);
    if (admin) {
      return { orderRef, order, isAdmin: true };
    }

    const secret = await getSigningKey();
    const sessionToken = String(req.headers['x-studio-token'] || '');
    if (sessionToken && verifyStudioSession(secret, sessionToken, orderId)) {
      return { orderRef, order, isAdmin: false };
    }

    const rawKey = String(req.headers['x-studio-key'] || '').trim();
    if (rawKey) {
      const authSnap = await orderRef.collection('private').doc('auth').get();
      const storedHash = authSnap.exists ? authSnap.data()?.accessKeyHash : '';
      if (storedHash && safeEqualHex(sha256Hex(rawKey), storedHash)) {
        return { orderRef, order, isAdmin: false };
      }
    }

    res.status(401).json({ error: 'Chave de acesso inválida ou sessão expirada. Informe seu código do pedido novamente.' });
    return null;
  }

  const hasServerAdc = Boolean(process.env.K_SERVICE || process.env.GOOGLE_APPLICATION_CREDENTIALS);

  async function getBillingSettings() {
    if (!hasServerAdc) return { ...DEFAULT_BILLING_SETTINGS };
    const snap = await adminDb.collection('platformSettings').doc('billing').get();
    if (!snap.exists) return { ...DEFAULT_BILLING_SETTINGS };
    return { ...DEFAULT_BILLING_SETTINGS, ...snap.data() };
  }

  async function deleteSubcollection(parentRef, subName) {
    while (true) {
      const snap = await parentRef.collection(subName).limit(200).get();
      if (snap.empty) return;
      const batch = adminDb.batch();
      snap.docs.forEach((d) => batch.delete(d.ref));
      await batch.commit();
      if (snap.size < 200) return;
    }
  }

  // ===========================
  // PUBLIC CONFIG (NO SECRETS)
  // ===========================

  router.get('/studio/public-config', async (_req, res) => {
    try {
      const billing = await getBillingSettings();
      return res.json({
        ok: true,
        defaultPriceCents: Number(billing.defaultPriceCents || 18000),
        expressPriceCents: Number(billing.expressPriceCents || 26000),
        maxDirectUploadMb: Math.round(MAX_VIDEO_BYTES / (1024 * 1024)),
        pixEnabled: Boolean(billing.pixKey),
        sandboxInstantPayEnabled: Boolean(billing.sandboxInstantPayEnabled),
        emailNotificationsEnabled: emailer.isEnabled(),
      });
    } catch {
      return res.json({
        ok: true,
        defaultPriceCents: DEFAULT_BILLING_SETTINGS.defaultPriceCents,
        expressPriceCents: DEFAULT_BILLING_SETTINGS.expressPriceCents,
        maxDirectUploadMb: Math.round(MAX_VIDEO_BYTES / (1024 * 1024)),
        pixEnabled: true,
        sandboxInstantPayEnabled: DEFAULT_BILLING_SETTINGS.sandboxInstantPayEnabled,
        emailNotificationsEnabled: emailer.isEnabled(),
      });
    }
  });

  // ===========================
  // ADMIN BILLING CONFIG
  // ===========================

  router.get('/studio/admin/billing', async (req, res) => {
    const admin = await requireAdmin(req, res);
    if (!admin) return;
    try {
      const settings = await getBillingSettings();
      return res.json({ ok: true, settings });
    } catch {
      return res.status(500).json({ error: 'Erro ao carregar configurações de Pix.' });
    }
  });

  router.put('/studio/admin/billing', async (req, res) => {
    const admin = await requireAdmin(req, res);
    if (!admin) return;

    try {
      const body = req.body || {};
      const pixKeyType = ['cnpj', 'cpf', 'telefone', 'email', 'aleatoria'].includes(body.pixKeyType)
        ? body.pixKeyType
        : 'cnpj';
      const pixKey = String(body.pixKey || '').trim().slice(0, 140);
      const merchantName = String(body.merchantName || 'YUUKI MARKETING EDUC').trim().slice(0, 25);
      const merchantCity = String(body.merchantCity || 'GUARULHOS').trim().slice(0, 15);
      const defaultPriceCents = Math.max(0, Math.min(10000000, Math.round(Number(body.defaultPriceCents) || 0)));
      const expressPriceCents = Math.max(0, Math.min(10000000, Math.round(Number(body.expressPriceCents) || defaultPriceCents)));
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
        expressPriceCents,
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
  // CREATE PUBLIC FREELANCE STUDIO ORDER
  // ===========================

  router.post('/studio/orders', createOrderLimit, async (req, res) => {
    try {
      const body = req.body || {};
      const organizationName = String(body.organizationName || '').trim().slice(0, 120);
      const contactName = String(body.contactName || '').trim().slice(0, 100);
      const whatsapp = String(body.whatsapp || '').trim().slice(0, 30);
      const email = String(body.email || '').trim().toLowerCase().slice(0, 160);
      const segment = VALID_SEGMENTS.has(body.segment) ? body.segment : 'Escola / Colégio';
      const title = String(body.title || '').trim().slice(0, 140);

      if (!organizationName) return res.status(400).json({ error: 'Informe o nome da escola, instituição ou empresa.' });
      if (!contactName) return res.status(400).json({ error: 'Informe o nome do responsável.' });
      if (digitsOnly(whatsapp).length < 10) return res.status(400).json({ error: 'Informe um WhatsApp válido com DDD.' });
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Informe um e-mail válido.' });
      if (!title) return res.status(400).json({ error: 'Informe um título para o vídeo.' });

      const rawSourceType = 'link';
      const rawExternalUrl = normalizeHttpUrl(body.rawExternalUrl || '');
      const rawFileName = '';
      const rawMimeType = '';
      const rawSizeBytes = 0;
      const rawDurationSec = 0;

      if (!isValidHttpUrl(rawExternalUrl)) {
        return res.status(400).json({
          error: 'Informe um link válido do seu vídeo bruto (Google Drive, WeTransfer, Dropbox, OneDrive ou iCloud).',
        });
      }

      const objective = VALID_OBJECTIVES.has(body.objective) ? body.objective : 'autoridade';
      const format = VALID_FORMATS.has(body.format) ? body.format : 'reels';
      const editStyle = VALID_STYLES.has(body.editStyle) ? body.editStyle : 'dinamico';
      const urgency = VALID_URGENCIES.has(body.urgency) ? body.urgency : 'normal';
      const briefingNotes = String(body.briefingNotes || '').trim().slice(0, 1500);
      if (!briefingNotes) return res.status(400).json({ error: 'Escreva um breve mini-briefing explicando o que deseja na edição.' });

      const captionsRequested = body.captionsRequested !== false;
      const musicPreference = String(body.musicPreference || '').trim().slice(0, 160);
      const desiredDate =
        typeof body.desiredDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.desiredDate.trim())
          ? body.desiredDate.trim()
          : '';

      const billing = await getBillingSettings();
      const basePrice =
        urgency === 'urgente'
          ? Number(billing.expressPriceCents || billing.defaultPriceCents || 26000)
          : Number(billing.defaultPriceCents || 18000);

      const trackingCode = makeTrackingCode();
      const accessKey = crypto.randomBytes(20).toString('hex');
      const pixTxId = makePixTxId(trackingCode);

      const orderDoc = {
        trackingCode,
        organizationName,
        contactName,
        whatsapp,
        whatsappLast4: digitsOnly(whatsapp).slice(-4),
        email,
        segment,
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
        finalUploadedAt: null,
        hasPreviewVideo: false,
        adminNotes: '',
        status: 'enviado',
        priceCents: basePrice,
        paymentStatus: 'pendente',
        paymentLink: billing.defaultPaymentLink || '',
        pixTxId,
        receiptNote: '',
        hasReceiptFile: false,
        receiptFileName: '',
        receiptMimeType: '',
        receiptSizeBytes: 0,
        receiptChunkCount: 0,
        deliveryConfirmedAt: null,
        deliveryFeedback: '',
        paidAt: null,
        releasedAt: null,
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      };

      const orderRef = await adminDb.collection('studioOrders').add(orderDoc);
      await orderRef.collection('private').doc('auth').set({
        accessKeyHash: sha256Hex(accessKey),
        accessKey,
        createdAt: FieldValue.serverTimestamp(),
      });

      const secret = await getSigningKey();
      const sessionToken = signStudioSession(secret, orderRef.id, Date.now() + 24 * 60 * 60 * 1000);

      let emailSent = false;
      try {
        const baseUrl = getRequestBaseUrl(req);
        const magicUrl = await buildOrderMagicUrl(req, orderRef, trackingCode, accessKey);
        const emailResult = await emailer.sendOrderReceivedEmails({
          order: { id: orderRef.id, ...orderDoc },
          magicUrl,
          adminUrl: `${baseUrl}${baseUrl.includes('github.io') ? '/login.html' : '/login'}`,
        });
        emailSent = Boolean(emailResult?.clientRes?.ok);
      } catch (emailErr) {
        console.error('Studio order confirmation email error:', emailErr?.message || emailErr);
      }

      return res.status(201).json({
        ok: true,
        id: orderRef.id,
        trackingCode,
        accessKey,
        sessionToken,
        emailSent,
        order: sanitizeOrderForClient(orderRef.id, orderDoc),
      });
    } catch (err) {
      console.error('Studio create order error:', err?.message || err);
      return res.status(500).json({ error: 'Não foi possível enviar seu pedido agora. Tente novamente.' });
    }
  });

  // ===========================
  // PUBLIC ORDER LOOKUP (BY TRACKING CODE + KEY OR EMAIL/WHATSAPP LAST 4)
  // ===========================

  router.post('/studio/lookup', lookupOrderLimit, async (req, res) => {
    try {
      const trackingCode = String(req.body?.trackingCode || '').trim().toUpperCase();
      const accessKey = String(req.body?.accessKey || '').trim();
      const contactVerify = String(req.body?.contactVerify || '').trim();

      if (!trackingCode || trackingCode.length < 5) {
        return res.status(400).json({ error: 'Informe o código do pedido (ex: YUK-4821AB).' });
      }
      if (!accessKey && !contactVerify) {
        return res.status(400).json({ error: 'Informe o e-mail ou os últimos 4 dígitos do WhatsApp usado no pedido.' });
      }

      const snap = await adminDb
        .collection('studioOrders')
        .where('trackingCode', '==', trackingCode)
        .limit(1)
        .get();

      if (snap.empty) {
        return res.status(404).json({ error: 'Pedido não encontrado. Verifique o código informado.' });
      }

      const doc = snap.docs[0];
      const data = doc.data();
      let authorized = false;

      if (accessKey) {
        const authSnap = await doc.ref.collection('private').doc('auth').get();
        const storedHash = authSnap.exists ? authSnap.data()?.accessKeyHash : '';
        if (storedHash && safeEqualHex(sha256Hex(accessKey), storedHash)) {
          authorized = true;
        }
      }

      if (!authorized && contactVerify) {
        const verifyLower = contactVerify.toLowerCase();
        const verifyDigits = digitsOnly(contactVerify);
        const orderEmail = String(data.email || '').toLowerCase();
        const orderLast4 = String(data.whatsappLast4 || digitsOnly(data.whatsapp).slice(-4));
        if (
          (orderEmail && verifyLower === orderEmail) ||
          (orderLast4 && verifyDigits.length >= 4 && verifyDigits.slice(-4) === orderLast4)
        ) {
          authorized = true;
        }
      }

      if (!authorized) {
        return res.status(403).json({
          error: 'Dados de verificação não conferem com este pedido. Use o e-mail ou os 4 últimos dígitos do WhatsApp cadastrado.',
        });
      }

      const secret = await getSigningKey();
      const sessionToken = signStudioSession(secret, doc.id, Date.now() + 24 * 60 * 60 * 1000);

      return res.json({
        ok: true,
        id: doc.id,
        sessionToken,
        order: sanitizeOrderForClient(doc.id, data),
      });
    } catch (err) {
      console.error('Studio lookup error:', err?.message || err);
      return res.status(500).json({ error: 'Erro ao consultar o pedido.' });
    }
  });

  // ===========================
  // GET ORDER STATE (REFRESH)
  // ===========================

  router.get('/studio/orders/:orderId', async (req, res) => {
    const access = await verifyOrderAccess(req, res, req.params.orderId);
    if (!access) return;
    return res.json({
      ok: true,
      order: sanitizeOrderForClient(access.order.id, access.order),
    });
  });

  // ===========================
  // CHUNKED UPLOADS (RAW / FINAL / RECEIPT)
  // ===========================

  router.post(
    '/studio/orders/:orderId/chunk',
    express.raw({ type: 'application/octet-stream', limit: '720kb' }),
    async (req, res) => {
      const access = await verifyOrderAccess(req, res, req.params.orderId);
      if (!access) return;

      const kind = String(req.query.kind || '').trim();
      const index = Number(req.query.index);
      const totalChunks = Number(req.query.total);

      if (kind === 'raw') {
        return res.status(400).json({ error: 'O envio de vídeos brutos é feito exclusivamente por link (Google Drive, WeTransfer, Dropbox, etc.) para manter a qualidade original.' });
      }
      if (!['final', 'receipt'].includes(kind)) {
        return res.status(400).json({ error: 'Tipo de upload inválido.' });
      }
      if (kind === 'final' && !access.isAdmin) {
        return res.status(403).json({ error: 'Apenas o administrador pode enviar o vídeo final editado.' });
      }
      const maxChunks = kind === 'receipt' ? MAX_CHUNKS_RECEIPT : MAX_CHUNKS_VIDEO;
      if (!Number.isInteger(index) || index < 0 || !Number.isInteger(totalChunks) || totalChunks < 1 || totalChunks > maxChunks || index >= totalChunks) {
        return res.status(400).json({ error: 'Arquivo acima do limite permitido.' });
      }

      const buf = Buffer.isBuffer(req.body) ? req.body : Buffer.from([]);
      if (buf.length === 0 || buf.length > MAX_CHUNK_BYTES) {
        return res.status(400).json({ error: 'Bloco binário inválido.' });
      }

      // Magic-byte validation on chunk 0 to block spoofed/renamed files
      if (index === 0) {
        const isReceiptValid = (b) => {
          if (b.length < 4) return false;
          const isPng = b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47;
          const isJpg = b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
          const isPdf = b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46;
          const isWebp =
            b.length >= 12 &&
            b.toString('ascii', 0, 4) === 'RIFF' &&
            b.toString('ascii', 8, 12) === 'WEBP';
          return isPng || isJpg || isPdf || isWebp;
        };
        const isVideoValid = (b) => {
          if (b.length < 8) return false;
          const isIsoBmff = b.toString('ascii', 4, 8) === 'ftyp'; // mp4, mov, m4v, 3gp
          const isWebmMkv = b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3;
          const isOgg = b.toString('ascii', 0, 4) === 'OggS';
          const isMpeg = b[0] === 0x00 && b[1] === 0x00 && b[2] === 0x01 && (b[3] === 0xba || b[3] === 0xb3);
          return isIsoBmff || isWebmMkv || isOgg || isMpeg;
        };
        if (kind === 'receipt' && !isReceiptValid(buf)) {
          return res.status(400).json({ error: 'Arquivo de comprovante inválido. Envie uma imagem PNG, JPG, WEBP ou PDF legítimo.' });
        }
        if (kind === 'final' && !isVideoValid(buf)) {
          return res.status(400).json({ error: 'Arquivo de vídeo inválido. Envie um vídeo MP4, MOV ou WEBM legítimo.' });
        }
      }

      try {
        const subName = kind === 'final' ? 'finalChunks' : 'receiptChunks';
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
        console.error('Studio chunk error:', err?.message || err);
        return res.status(500).json({ error: 'Erro ao gravar bloco do arquivo.' });
      }
    }
  );

  router.post('/studio/orders/:orderId/complete-upload', async (req, res) => {
    const access = await verifyOrderAccess(req, res, req.params.orderId);
    if (!access) return;

    const kind = String(req.body?.kind || '').trim();
    if (kind === 'raw') {
      return res.status(400).json({ error: 'O envio de vídeos brutos é feito exclusivamente por link para preservar a qualidade original.' });
    }
    if (!['final', 'receipt'].includes(kind)) {
      return res.status(400).json({ error: 'Tipo de upload inválido.' });
    }
    if (kind === 'final' && !access.isAdmin) {
      return res.status(403).json({ error: 'Apenas o administrador pode enviar o vídeo final.' });
    }

    try {
      const subName = kind === 'final' ? 'finalChunks' : 'receiptChunks';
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

      const fileName = sanitizeFileName(req.body?.fileName || '', kind === 'receipt' ? 'comprovante.png' : 'video.mp4');
      const mimeSet = kind === 'receipt' ? ALLOWED_RECEIPT_MIMES : ALLOWED_VIDEO_MIMES;
      const mimeType = mimeSet.has(req.body?.mimeType)
        ? req.body.mimeType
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
          finalUploadedAt: FieldValue.serverTimestamp(),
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

      const fresh = await access.orderRef.get();
      const freshData = fresh.data() || {};
      if (kind === 'final' && freshData.status === 'aguardando_pagamento' && access.order.status !== 'aguardando_pagamento') {
        buildOrderMagicUrl(req, access.orderRef, freshData.trackingCode)
          .then((magicUrl) => emailer.sendPreviewReadyEmail({ order: { id: fresh.id, ...freshData }, magicUrl }))
          .catch((e) => console.error('Preview ready email error:', e?.message || e));
      }
      return res.json({
        ok: true,
        order: sanitizeOrderForClient(fresh.id, freshData),
      });
    } catch (err) {
      console.error('Studio complete upload error:', err?.message || err);
      return res.status(500).json({ error: 'Erro ao finalizar upload.' });
    }
  });

  // ===========================
  // PIX PAYMENT INFO & PROOF SUBMISSION
  // ===========================

  router.get('/studio/orders/:orderId/payment-info', async (req, res) => {
    const access = await verifyOrderAccess(req, res, req.params.orderId);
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
            description: `Edicao ${order.trackingCode}`.slice(0, 35),
          })
        : '';
      const pixQrSvg = pixPayload ? await generatePixQrSvg(pixPayload) : '';

      return res.json({
        ok: true,
        priceCents: amountCents,
        paymentStatus: order.paymentStatus,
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
      console.error('Studio payment info error:', err?.message || err);
      return res.status(500).json({ error: 'Erro ao gerar QR Code Pix.' });
    }
  });

  router.post('/studio/orders/:orderId/submit-payment-proof', async (req, res) => {
    const access = await verifyOrderAccess(req, res, req.params.orderId);
    if (!access) return;

    try {
      const receiptNote = String(req.body?.receiptNote || '').trim().slice(0, 500);
      if (access.order.paymentStatus === 'pago' || access.order.paymentStatus === 'isento') {
        return res.json({ ok: true, order: sanitizeOrderForClient(access.order.id, access.order) });
      }
      await access.orderRef.update({
        receiptNote: receiptNote || access.order.receiptNote || 'Pagamento informado pelo cliente (aguardando conferência).',
        paymentStatus: 'aguardando_confirmacao',
        status: 'pagamento_em_analise',
        updatedAt: FieldValue.serverTimestamp(),
      });
      const fresh = await access.orderRef.get();
      return res.json({ ok: true, order: sanitizeOrderForClient(fresh.id, fresh.data()) });
    } catch {
      return res.status(500).json({ error: 'Erro ao enviar comprovante.' });
    }
  });

  router.post('/studio/orders/:orderId/sandbox-pay', async (req, res) => {
    const access = await verifyOrderAccess(req, res, req.params.orderId);
    if (!access) return;

    try {
      const billing = await getBillingSettings();
      if (!billing.sandboxInstantPayEnabled) {
        return res.status(403).json({ error: 'O modo de teste instantâneo está desativado pelo administrador.' });
      }
      await access.orderRef.update({
        paymentStatus: 'pago',
        status: 'liberado',
        receiptNote: 'Pagamento confirmado instantaneamente (Modo Teste).',
        paidAt: FieldValue.serverTimestamp(),
        releasedAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      });
      const fresh = await access.orderRef.get();
      const freshData = fresh.data() || {};
      buildOrderMagicUrl(req, access.orderRef, freshData.trackingCode)
        .then((magicUrl) => emailer.sendVideoReleasedEmail({ order: { id: fresh.id, ...freshData }, magicUrl }))
        .catch((e) => console.error('Video released email error:', e?.message || e));
      return res.json({ ok: true, order: sanitizeOrderForClient(fresh.id, freshData) });
    } catch {
      return res.status(500).json({ error: 'Erro no pagamento de teste.' });
    }
  });

  router.post('/studio/orders/:orderId/confirm-delivery', async (req, res) => {
    const access = await verifyOrderAccess(req, res, req.params.orderId);
    if (!access) return;

    try {
      const order = access.order;
      const unlocked =
        order.status === 'liberado' && (order.paymentStatus === 'pago' || order.paymentStatus === 'isento');
      if (!unlocked) {
        return res.status(400).json({ error: 'A confirmação de recebimento só está disponível após a liberação do vídeo final em HD.' });
      }
      const deliveryFeedback = String(req.body?.feedback || '').trim().slice(0, 600);
      await access.orderRef.update({
        deliveryConfirmedAt: FieldValue.serverTimestamp(),
        deliveryFeedback: deliveryFeedback || order.deliveryFeedback || 'Recebimento do vídeo final confirmado pelo cliente.',
        updatedAt: FieldValue.serverTimestamp(),
      });
      const fresh = await access.orderRef.get();
      return res.json({ ok: true, order: sanitizeOrderForClient(fresh.id, fresh.data()) });
    } catch (err) {
      console.error('Studio confirm delivery error:', err?.message || err);
      return res.status(500).json({ error: 'Erro ao confirmar recebimento da entrega.' });
    }
  });

  // ===========================
  // ADMIN CONTROLS ON FREELANCE STUDIO ORDERS
  // ===========================

  router.get('/studio/admin/orders', async (req, res) => {
    const admin = await requireAdmin(req, res);
    if (!admin) return;
    try {
      const snap = await adminDb.collection('studioOrders').get();
      const orders = snap.docs
        .map((d) => {
          const data = d.data();
          return {
            id: d.id,
            ...data,
            createdAtMs: serializeTimestamp(data.createdAt),
            updatedAtMs: serializeTimestamp(data.updatedAt),
            paidAtMs: serializeTimestamp(data.paidAt),
            releasedAtMs: serializeTimestamp(data.releasedAt),
            finalUploadedAtMs: serializeTimestamp(data.finalUploadedAt),
            deliveryConfirmedAtMs: serializeTimestamp(data.deliveryConfirmedAt),
          };
        })
        .sort((a, b) => (b.updatedAtMs || b.createdAtMs || 0) - (a.updatedAtMs || a.createdAtMs || 0));
      return res.json({ ok: true, orders });
    } catch (err) {
      console.error('Studio admin list error:', err?.message || err);
      return res.status(500).json({ error: 'Erro ao carregar pedidos do Estúdio.' });
    }
  });

  router.get('/studio/admin/orders/:orderId/magic-link', async (req, res) => {
    const admin = await requireAdmin(req, res);
    if (!admin) return;
    const access = await verifyOrderAccess(req, res, req.params.orderId);
    if (!access) return;

    try {
      const authSnap = await access.orderRef.collection('private').doc('auth').get();
      let accessKey = authSnap.exists ? authSnap.data()?.accessKey : '';
      if (!accessKey) {
        accessKey = crypto.randomBytes(20).toString('hex');
        await access.orderRef.collection('private').doc('auth').set(
          { accessKey, accessKeyHash: sha256Hex(accessKey), updatedAt: FieldValue.serverTimestamp() },
          { merge: true }
        );
      }
      return res.json({
        ok: true,
        trackingCode: access.order.trackingCode,
        path: `/estudio?codigo=${encodeURIComponent(access.order.trackingCode)}&chave=${encodeURIComponent(accessKey)}`,
      });
    } catch {
      return res.status(500).json({ error: 'Não foi possível gerar o link do pedido.' });
    }
  });

  router.patch('/studio/admin/orders/:orderId', async (req, res) => {
    const admin = await requireAdmin(req, res);
    if (!admin) return;
    const access = await verifyOrderAccess(req, res, req.params.orderId);
    if (!access) return;

    try {
      const body = req.body || {};
      const updates = { updatedAt: FieldValue.serverTimestamp() };

      if (body.status !== undefined) {
        if (!VALID_STATUSES.has(body.status)) return res.status(400).json({ error: 'Status inválido.' });
        updates.status = body.status;
      }
      if (body.priceCents !== undefined) {
        updates.priceCents = Math.max(0, Math.min(10000000, Math.round(Number(body.priceCents) || 0)));
      }
      if (body.paymentLink !== undefined) {
        const link = normalizeHttpUrl(body.paymentLink || '');
        if (link && !isValidHttpUrl(link)) {
          return res.status(400).json({ error: 'Link de pagamento inválido. Use https://...' });
        }
        updates.paymentLink = link;
      }
      if (body.adminNotes !== undefined) {
        updates.adminNotes = String(body.adminNotes || '').trim().slice(0, 1200);
      }

      if (body.finalExternalUrl !== undefined) {
        const extUrl = normalizeHttpUrl(body.finalExternalUrl || '');
        if (extUrl) {
          if (!isValidHttpUrl(extUrl)) {
            return res.status(400).json({ error: 'Link final protegido inválido. Use https://...' });
          }
          await access.orderRef.collection('private').doc('final').set(
            {
              sourceType: 'link',
              externalUrl: extUrl,
              fileName: sanitizeFileName(body.finalFileName || `${access.order.title} — Final HD`, 'Vídeo Final HD'),
              updatedAt: FieldValue.serverTimestamp(),
            },
            { merge: true }
          );
          updates.hasFinalVideo = true;
          updates.finalSourceType = 'link';
          updates.finalFileName = sanitizeFileName(body.finalFileName || `${access.order.title} — Final HD`, 'Vídeo Final HD');
          updates.finalUploadedAt = FieldValue.serverTimestamp();
          if (!updates.status && (access.order.status === 'enviado' || access.order.status === 'em_edicao')) {
            updates.status =
              access.order.paymentStatus === 'pago' || access.order.paymentStatus === 'isento'
                ? 'liberado'
                : 'aguardando_pagamento';
          }
        }
      }

      await access.orderRef.update(updates);
      if (updates.status === 'aguardando_pagamento' && access.order.status !== 'aguardando_pagamento') {
        const mergedOrder = { ...access.order, ...updates };
        buildOrderMagicUrl(req, access.orderRef, mergedOrder.trackingCode)
          .then((magicUrl) => emailer.sendPreviewReadyEmail({ order: mergedOrder, magicUrl }))
          .catch((e) => console.error('Preview ready email error:', e?.message || e));
      }
      return res.json({ ok: true });
    } catch (err) {
      console.error('Studio admin patch error:', err?.message || err);
      return res.status(500).json({ error: 'Erro ao salvar alterações do pedido.' });
    }
  });

  router.post('/studio/admin/orders/:orderId/confirm-payment', async (req, res) => {
    const admin = await requireAdmin(req, res);
    if (!admin) return;
    const access = await verifyOrderAccess(req, res, req.params.orderId);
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
      const updatedOrder = { ...access.order, paymentStatus, status: 'liberado' };
      buildOrderMagicUrl(req, access.orderRef, updatedOrder.trackingCode)
        .then((magicUrl) => emailer.sendVideoReleasedEmail({ order: updatedOrder, magicUrl }))
        .catch((e) => console.error('Video released email error:', e?.message || e));
      return res.json({ ok: true, paymentStatus, status: 'liberado' });
    } catch {
      return res.status(500).json({ error: 'Erro ao confirmar pagamento.' });
    }
  });

  router.post('/studio/admin/orders/:orderId/reopen-payment', async (req, res) => {
    const admin = await requireAdmin(req, res);
    if (!admin) return;
    const access = await verifyOrderAccess(req, res, req.params.orderId);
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
      return res.status(500).json({ error: 'Erro ao bloquear pedido.' });
    }
  });

  router.delete('/studio/admin/orders/:orderId', async (req, res) => {
    const admin = await requireAdmin(req, res);
    if (!admin) return;
    const access = await verifyOrderAccess(req, res, req.params.orderId);
    if (!access) return;

    try {
      await deleteSubcollection(access.orderRef, 'rawChunks');
      await deleteSubcollection(access.orderRef, 'finalChunks');
      await deleteSubcollection(access.orderRef, 'receiptChunks');
      await deleteSubcollection(access.orderRef, 'private');
      await access.orderRef.delete();
      return res.json({ ok: true });
    } catch {
      return res.status(500).json({ error: 'Erro ao excluir pedido.' });
    }
  });

  // ===========================
  // SIGNED MEDIA ACCESS TOKEN & SERVER-SIDE PAYWALL STREAMER
  // ===========================

  router.post('/studio/orders/:orderId/access-token', async (req, res) => {
    const access = await verifyOrderAccess(req, res, req.params.orderId);
    if (!access) return;

    const kind = String(req.body?.kind || '').trim();
    const download = Boolean(req.body?.download);
    if (!['raw', 'preview', 'final', 'receipt'].includes(kind)) {
      return res.status(400).json({ error: 'Tipo de mídia inválido.' });
    }

    const order = access.order;

    if (kind === 'final') {
      const unlocked =
        access.isAdmin ||
        (order.status === 'liberado' && (order.paymentStatus === 'pago' || order.paymentStatus === 'isento'));
      if (!unlocked) {
        return res.status(402).json({
          error: 'Pagamento pendente. O download em HD é liberado automaticamente assim que o pagamento for confirmado.',
        });
      }
      if (!order.hasFinalVideo) {
        return res.status(404).json({ error: 'O vídeo final ainda não foi anexado.' });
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
        return res.status(404).json({ error: 'Arquivo bruto não encontrado.' });
      }
    }

    if (kind === 'preview') {
      if (!order.hasFinalVideo || order.finalSourceType !== 'upload' || !order.finalChunkCount) {
        return res.status(404).json({ error: 'Prévia em vídeo indisponível para este pedido.' });
      }
    }

    if (kind === 'receipt' && (!order.hasReceiptFile || !order.receiptChunkCount)) {
      return res.status(404).json({ error: 'Comprovante não encontrado.' });
    }

    try {
      const secret = await getSigningKey();
      const exp = Date.now() + 10 * 60 * 1000;
      const dlFlag = kind === 'preview' ? false : download;
      const admFlag = access.isAdmin;
      const sig = signStreamParams(secret, { orderId: order.id, kind, exp, dl: dlFlag, adm: admFlag });
      const streamUrl = `/api/studio/orders/${encodeURIComponent(order.id)}/stream/${kind}?exp=${exp}&dl=${
        dlFlag ? '1' : '0'
      }&adm=${admFlag ? '1' : '0'}&sig=${sig}`;
      return res.json({
        ok: true,
        sourceType: 'stream',
        url: streamUrl,
        fileName:
          kind === 'final'
            ? order.finalFileName || 'video-final-yuuki.mp4'
            : kind === 'raw'
              ? order.rawFileName || 'video-bruto.mp4'
              : kind === 'receipt'
                ? order.receiptFileName || 'comprovante.png'
                : 'previa-yuuki.mp4',
      });
    } catch {
      return res.status(500).json({ error: 'Erro ao gerar acesso temporário.' });
    }
  });

  router.get('/studio/orders/:orderId/stream/:kind', async (req, res) => {
    const orderId = String(req.params.orderId || '');
    const kind = String(req.params.kind || '');
    const exp = Number(req.query.exp || 0);
    const dl = req.query.dl === '1';
    const adm = req.query.adm === '1';
    const sig = String(req.query.sig || '');

    if (!['raw', 'preview', 'final', 'receipt'].includes(kind)) return res.status(400).send('Invalid kind');
    if (!Number.isFinite(exp) || Date.now() > exp) return res.status(401).send('Link expired');

    try {
      const secret = await getSigningKey();
      const expected = signStreamParams(secret, { orderId, kind, exp, dl, adm });
      if (!safeEqualHex(sig, expected)) return res.status(403).send('Invalid signature');

      const orderRef = adminDb.collection('studioOrders').doc(orderId);
      const orderSnap = await orderRef.get();
      if (!orderSnap.exists) return res.status(404).send('Order not found');
      const order = orderSnap.data();

      if (kind === 'final' && !adm) {
        const unlocked =
          order.status === 'liberado' && (order.paymentStatus === 'pago' || order.paymentStatus === 'isento');
        if (!unlocked) return res.status(402).send('Payment required');
      }

      const subName = kind === 'raw' ? 'rawChunks' : kind === 'receipt' ? 'receiptChunks' : 'finalChunks';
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
        'video-yuuki.mp4'
      );

      const chunksSnap = await orderRef.collection(subName).orderBy('index', 'asc').get();
      if (chunksSnap.empty) return res.status(404).send('Media not found');

      const fullBuffer = Buffer.concat(
        chunksSnap.docs.map((d) => {
          const data = d.data();
          return Buffer.isBuffer(data.data) ? data.data : Buffer.from(data.data || []);
        })
      );
      const actualSize = fullBuffer.length;

      res.setHeader('Content-Type', mimeType);
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Cache-Control', 'no-store, max-age=0');
      res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
      res.setHeader(
        'Content-Disposition',
        `${dl && kind !== 'preview' ? 'attachment' : 'inline'}; filename="${fileName.replace(/"/g, '')}"`
      );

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
      console.error('Studio stream error:', err?.message || err);
      return res.status(500).send('Stream error');
    }
  });

  return router;
}
