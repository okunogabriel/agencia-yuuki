import express from 'express';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { createStudioRouter } from './lib/studio-routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ADMIN_EMAIL = 'gabriel.yuuki.okuno@gmail.com';
const firebaseConfig = JSON.parse(
  readFileSync(path.join(__dirname, 'firebase-applet-config.json'), 'utf8')
);

const adminApp = getApps().length
  ? getApps()[0]
  : initializeApp({ projectId: firebaseConfig.projectId });
const adminAuth = getAuth(adminApp);
const adminDb = getFirestore(adminApp, firebaseConfig.firestoreDatabaseId);

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled promise rejection:', reason?.message || reason);
});

const app = express();
const port = Number(process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '64kb' }));

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.clarity.ms https://*.clarity.ms https://apis.google.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https://placehold.co https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://*.clarity.ms https://c.bing.com https://*.googleusercontent.com",
  "media-src 'self' blob:",
  "connect-src 'self' https://*.googleapis.com https://*.firebaseio.com https://*.firebaseapp.com wss://*.firebaseio.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.clarity.ms",
  "frame-src 'self' https://www.instagram.com https://*.firebaseapp.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

function createApiRateLimiter(maxHits, windowMs) {
  const buckets = new Map();
  return (req, res, next) => {
    const ip = String(req.ip || req.socket?.remoteAddress || 'unknown');
    const now = Date.now();
    const recent = (buckets.get(ip) || []).filter((t) => now - t < windowMs);
    if (recent.length >= maxHits) {
      return res.status(429).json({ error: 'Muitas requisições em sequência. Aguarde um instante e tente novamente.' });
    }
    recent.push(now);
    buckets.set(ip, recent);
    if (buckets.size > 3000) {
      for (const [k, v] of buckets.entries()) {
        if (!v.some((t) => now - t < windowMs)) buckets.delete(k);
      }
    }
    return next();
  };
}

const globalApiLimit = createApiRateLimiter(120, 60 * 1000);
const adminProvisionLimit = createApiRateLimiter(20, 10 * 60 * 1000);

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  res.setHeader('Content-Security-Policy', CONTENT_SECURITY_POLICY);
  if (req.secure || req.headers['x-forwarded-proto'] === 'https') {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }
  next();
});

const ALLOWED_CORS_ORIGINS = new Set([
  'https://okunogabriel.github.io',
  'https://agencia-yuuki-166693765891.us-east1.run.app',
  'https://agencia-yuuki-wdzim5dona-ue.a.run.app',
  'https://plataforma-teste-166693765891.us-east1.run.app',
  'https://plataforma-teste-wdzim5dona-ue.a.run.app',
]);

// Block search indexing on all API routes, enforce strict CORS allowlist, and apply rate limit
app.use('/api', (req, res, next) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  const origin = String(req.headers.origin || '').trim();
  if (origin && ALLOWED_CORS_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization,x-studio-token,x-studio-key');
    res.setHeader('Access-Control-Max-Age', '86400');
  }
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  if (req.path === '/health') return next();
  return globalApiLimit(req, res, next);
});

// Health endpoint (verifies live Firestore connectivity on Cloud Run)
const hasServerAdc = Boolean(process.env.K_SERVICE || process.env.GOOGLE_APPLICATION_CREDENTIALS);
app.get('/api/health', async (_req, res) => {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  let dbStatus = hasServerAdc ? 'ok' : 'local_skip';
  if (hasServerAdc) {
    try {
      await adminDb.collection('platformSettings').doc('billing').get();
    } catch (err) {
      console.error('Healthcheck Firestore error:', err?.message || err);
      return res.status(503).json({ ok: false, db: 'error', timestamp: new Date().toISOString() });
    }
  }
  return res.json({
    ok: true,
    db: dbStatus,
    uptimeSec: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// Admin-only 1-click full JSON backup (excludes _serverSecrets and binary chunks)
app.get('/api/admin/backup-export', adminProvisionLimit, async (req, res) => {
  try {
    const authHeader = String(req.headers.authorization || '');
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    if (!match) {
      return res.status(401).json({ error: 'Token de autenticação ausente.' });
    }
    const decoded = await adminAuth.verifyIdToken(match[1]);
    const callerEmail = String(decoded.email || '').trim().toLowerCase();
    if (!decoded.email_verified || callerEmail !== ADMIN_EMAIL) {
      return res.status(403).json({ error: 'Apenas o administrador pode exportar backups.' });
    }

    const serializeValue = (val) => {
      if (val == null) return val;
      if (typeof val.toDate === 'function') return val.toDate().toISOString();
      if (Array.isArray(val)) return val.map(serializeValue);
      if (typeof val === 'object') {
        const out = {};
        for (const [k, v] of Object.entries(val)) {
          out[k] = serializeValue(v);
        }
        return out;
      }
      return val;
    };

    const collectionNames = [
      'clients',
      'deliverables',
      'briefings',
      'ideas',
      'calendarTasks',
      'accessRequests',
      'studioOrders',
      'platformSettings',
    ];

    const collections = {};
    let totalDocs = 0;
    for (const colName of collectionNames) {
      const snap = await adminDb.collection(colName).get();
      collections[colName] = snap.docs.map((d) => ({
        id: d.id,
        ...serializeValue(d.data()),
      }));
      totalDocs += snap.size;
    }

    const today = new Date().toISOString().slice(0, 10);
    const payload = {
      exportedAt: new Date().toISOString(),
      projectId: firebaseConfig.projectId,
      databaseId: firebaseConfig.firestoreDatabaseId,
      totalDocs,
      collections,
    };

    res.setHeader('Cache-Control', 'no-store, max-age=0');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="yuuki-backup-${today}.json"`);
    return res.status(200).send(JSON.stringify(payload, null, 2));
  } catch (err) {
    console.error('Admin backup export error:', err?.message || err);
    return res.status(500).json({ error: 'Não foi possível gerar o backup agora.' });
  }
});

// Public freelance "Estúdio de Edições" & Admin management APIs
app.use('/api', createStudioRouter({ adminAuth, adminDb, adminEmail: ADMIN_EMAIL }));

// Admin-only endpoint to provision or update a client's Firebase Auth login (verified by Admin SDK)
app.post('/api/admin/provision-client-auth', adminProvisionLimit, async (req, res) => {
  try {
    const authHeader = String(req.headers.authorization || '');
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    if (!match) {
      return res.status(401).json({ error: 'Token de autenticação ausente.' });
    }

    const decoded = await adminAuth.verifyIdToken(match[1]);
    const callerEmail = String(decoded.email || '').trim().toLowerCase();
    if (!decoded.email_verified || callerEmail !== ADMIN_EMAIL) {
      return res.status(403).json({ error: 'Apenas o administrador pode configurar acessos de clientes.' });
    }

    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    const displayName = String(req.body?.displayName || '').trim().slice(0, 120);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      return res.status(400).json({ error: 'E-mail de login inválido.' });
    }
    if (email === ADMIN_EMAIL) {
      return res.status(400).json({ error: 'Não é permitido alterar a conta de administrador por este formulário.' });
    }
    if (password.length < 6 || password.length > 128) {
      return res.status(400).json({ error: 'A senha precisa ter no mínimo 6 caracteres (regra do Firebase Auth).' });
    }

    let userRecord;
    try {
      const existing = await adminAuth.getUserByEmail(email);
      userRecord = await adminAuth.updateUser(existing.uid, {
        password,
        displayName: displayName || existing.displayName,
        emailVerified: true,
        disabled: false,
      });
    } catch (lookupErr) {
      if (lookupErr?.code === 'auth/user-not-found') {
        userRecord = await adminAuth.createUser({
          email,
          password,
          displayName: displayName || email.split('@')[0],
          emailVerified: true,
        });
      } else {
        throw lookupErr;
      }
    }

    return res.json({
      ok: true,
      uid: userRecord.uid,
      email: userRecord.email,
    });
  } catch (err) {
    const code = err?.code || '';
    if (code === 'auth/id-token-expired' || code === 'auth/argument-error') {
      return res.status(401).json({ error: 'Sessão expirada. Faça login novamente como admin.' });
    }
    if (code === 'auth/insufficient-permission' || String(err?.message || '').includes('PERMISSION_DENIED')) {
      return res.status(403).json({
        error: 'Permissão insuficiente no servidor para criar usuários automaticamente. Crie o e-mail na aba Users do Console do Firebase.',
      });
    }
    return res.status(500).json({
      error: 'Não foi possível criar/atualizar o login agora. Verifique se o provedor Email/Password está ativado no Firebase Console.',
    });
  }
});

// Redirect legacy admin-login path to the unified login page
app.get('/admin-login', (_req, res) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  res.redirect(302, '/login');
});

// Unified login and portal routes (never indexed by search engines)
app.get(['/login', '/login.html', '/portal', '/clientes', '/admin'], (_req, res) => {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  res.sendFile(path.join(__dirname, 'login.html'));
});

// Serve built portal assets and public media safely (never expose config/source files)
app.use('/public', express.static(path.join(__dirname, 'public'), {
  maxAge: '1h',
  etag: true,
  lastModified: true,
  dotfiles: 'ignore',
}));

app.use('/thumbs', express.static(path.join(__dirname, 'thumbs'), {
  maxAge: '7d',
  dotfiles: 'ignore',
}));

const ALLOWED_ROOT_ASSETS = new Set([
  '/logo-yuuki.png',
  '/og-cover.png',
  '/foto-gabriel.png',
  '/foto-almir-vieira.png',
  '/logo-colegio-canada.png',
  '/logo-poliedro-guarulhos.png',
  '/logo-poliedro-sistema.png',
  '/robots.txt',
  '/sitemap.xml',
]);

app.use((req, res, next) => {
  if ((req.method === 'GET' || req.method === 'HEAD') && ALLOWED_ROOT_ASSETS.has(req.path)) {
    if (req.path === '/robots.txt' || req.path === '/sitemap.xml') {
      res.setHeader('Cache-Control', 'public, max-age=3600');
    } else {
      res.setHeader('Cache-Control', 'public, max-age=86400');
    }
    return res.sendFile(path.join(__dirname, req.path.slice(1)));
  }
  return next();
});

// Public Estúdio de Edições (freelance video editing storefront)
app.get(['/estudio', '/estudio-de-edicoes', '/estudio.html'], (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(__dirname, 'estudio.html'));
});

// Main marketing site
app.get(['/', '/index.html'], (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Clean SEO-safe 404 page for unknown routes
app.use((_req, res) => {
  res.status(404);
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  res.type('html').send(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow, noarchive" />
  <title>Página não encontrada — Yuuki | Marketing Educacional</title>
  <link rel="icon" type="image/png" href="/logo-yuuki.png" />
  <link rel="stylesheet" href="/public/tailwind.min.css?v=20261230p" />
</head>
<body class="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex items-center justify-center p-6">
  <main class="max-w-md w-full bg-white rounded-3xl border border-[#FFD7BA] shadow-lg p-8 text-center space-y-5">
    <img src="/logo-yuuki.png" alt="Logo Yuuki" class="h-10 w-auto mx-auto object-contain" />
    <span class="inline-block px-3 py-1 rounded-full bg-[#FFF5EE] border border-[#FFD7BA] text-[#FF7314] text-xs font-extrabold uppercase tracking-wider">Erro 404</span>
    <h1 class="text-2xl font-extrabold text-[#0F172A]">Página não encontrada</h1>
    <p class="text-sm text-[#475569] leading-relaxed">O endereço que você tentou acessar não existe ou foi movido.</p>
    <div class="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5">
      <a href="/" class="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#FF7314] hover:bg-[#E55F06] text-white text-sm font-bold transition-colors">Voltar para o início</a>
      <a href="/login" class="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#F8FAFC] hover:bg-[#FFF5EE] border border-[#E2E8F0] hover:border-[#FFD7BA] text-[#0F172A] text-sm font-bold transition-colors">Área do Cliente</a>
    </div>
  </main>
</body>
</html>`);
});

// Global Express error handler (never leaks stack traces to clients)
app.use((err, _req, res, _next) => {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Formato JSON inválido na requisição.' });
  }
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Tamanho dos dados enviados excedeu o limite permitido.' });
  }
  console.error('Unhandled Express error:', err?.message || err);
  if (res.headersSent) return undefined;
  return res.status(500).json({ error: 'Erro interno inesperado. Tente novamente em instantes.' });
});

app.listen(port, host, () => {
  console.log(`Yuuki server listening at http://localhost:${port}`);
});
