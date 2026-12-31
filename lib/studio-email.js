// Transactional email sender for "Estúdio de Edições" via Resend REST API (zero extra dependencies)

const DEFAULT_FROM = 'Estúdio Yuuki <onboarding@resend.dev>';
const RESEND_API_URL = 'https://api.resend.com/emails';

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

function wrapEmailLayout({ preheader, badge, title, bodyHtml, ctaLabel, ctaUrl, footerNote }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F8FAFC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0F172A;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader || title)}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8FAFC;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;background-color:#FFFFFF;border:1px solid #FFD7BA;border-radius:20px;overflow:hidden;">
          <tr>
            <td style="height:5px;background:linear-gradient(90deg,#FF7314,#FB923C,#FF7314);"></td>
          </tr>
          <tr>
            <td style="padding:28px 28px 10px 28px;">
              <p style="margin:0 0 12px 0;font-size:11px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:#FF7314;">
                ${escapeHtml(badge || 'Estúdio de Edições • Yuuki')}
              </p>
              <h1 style="margin:0;font-size:22px;line-height:1.25;font-weight:800;color:#0F172A;">
                ${escapeHtml(title)}
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding:12px 28px 24px 28px;font-size:14px;line-height:1.6;color:#334155;">
              ${bodyHtml}
              ${
                ctaLabel && ctaUrl
                  ? `<div style="margin:24px 0 8px 0;">
                       <a href="${escapeHtml(ctaUrl)}" target="_blank" rel="noopener noreferrer"
                          style="display:inline-block;padding:14px 24px;border-radius:12px;background-color:#FF7314;color:#FFFFFF;font-size:14px;font-weight:800;text-decoration:none;">
                         ${escapeHtml(ctaLabel)}
                       </a>
                     </div>`
                  : ''
              }
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px 22px 28px;background-color:#FFFBF8;border-top:1px solid #F1F5F9;font-size:12px;line-height:1.5;color:#64748B;">
              ${footerNote || 'Yuuki | Marketing Educacional &bull; Estúdio de Edições &bull; WhatsApp: (11) 98959-4217'}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function createStudioEmailer({ adminEmail }) {
  function getConfig() {
    const apiKey = String(process.env.RESEND_API_KEY || '').trim();
    const fromEmail = String(process.env.RESEND_FROM_EMAIL || DEFAULT_FROM).trim() || DEFAULT_FROM;
    return {
      enabled: Boolean(apiKey),
      apiKey,
      fromEmail,
    };
  }

  async function sendEmail({ to, subject, html, replyTo }) {
    const cfg = getConfig();
    if (!cfg.enabled) {
      return { ok: false, skipped: true, reason: 'RESEND_API_KEY not configured' };
    }
    const recipients = (Array.isArray(to) ? to : [to])
      .map((e) => String(e || '').trim().toLowerCase())
      .filter((e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e));
    if (recipients.length === 0) {
      return { ok: false, skipped: true, reason: 'No valid recipient' };
    }

    try {
      const resp = await fetch(RESEND_API_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${cfg.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: cfg.fromEmail,
          to: recipients,
          reply_to: replyTo || adminEmail,
          subject,
          html,
        }),
      });
      const body = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        console.error('Resend email failed:', resp.status, body?.message || body?.error || 'unknown');
        return { ok: false, status: resp.status, error: body?.message || 'Resend error' };
      }
      return { ok: true, id: body?.id || '' };
    } catch (err) {
      console.error('Resend network error:', err?.message || err);
      return { ok: false, error: err?.message || 'Network error' };
    }
  }

  async function sendOrderReceivedEmails({ order, magicUrl, adminUrl }) {
    const cfg = getConfig();
    if (!cfg.enabled) return { sent: false, skipped: true };

    const clientHtml = wrapEmailLayout({
      preheader: `Protocolo ${order.trackingCode} recebido! Acompanhe o status da sua edição em tempo real.`,
      badge: 'Confirmação de Pedido • Estúdio Yuuki',
      title: `Recebemos seu vídeo para edição! (${order.trackingCode})`,
      bodyHtml: `
        <p style="margin:0 0 12px 0;">Olá, <strong>${escapeHtml(order.contactName)}</strong>!</p>
        <p style="margin:0 0 16px 0;">Seu pedido de edição avulsa para <strong>${escapeHtml(order.organizationName)}</strong> foi registrado com sucesso no Estúdio de Edições da Yuuki.</p>
        <div style="padding:14px 16px;border-radius:14px;background-color:#FFF5EE;border:1px solid #FFD7BA;margin-bottom:16px;">
          <p style="margin:0 0 6px 0;font-size:12px;color:#9A3412;font-weight:700;text-transform:uppercase;">Protocolo de Acompanhamento</p>
          <p style="margin:0;font-size:22px;font-weight:800;font-family:monospace;color:#0F172A;">${escapeHtml(order.trackingCode)}</p>
        </div>
        <p style="margin:0 0 6px 0;"><strong>Vídeo:</strong> ${escapeHtml(order.title)}</p>
        <p style="margin:0 0 6px 0;"><strong>Investimento previsto:</strong> ${escapeHtml(formatBrl(order.priceCents))} (pago via Pix só após ver a prévia)</p>
        <p style="margin:12px 0 0 0;">Use o botão abaixo sempre que quiser acompanhar a edição, assistir à prévia ou baixar o arquivo final em HD:</p>
      `,
      ctaLabel: 'Acompanhar meu pedido agora →',
      ctaUrl: magicUrl,
      footerNote: `Guarde este e-mail para monitorar seu pedido. Link direto: <a href="${escapeHtml(magicUrl)}" style="color:#FF7314;">${escapeHtml(magicUrl)}</a>`,
    });

    const adminHtml = wrapEmailLayout({
      preheader: `Novo pedido avulso ${order.trackingCode} de ${order.organizationName}`,
      badge: 'Novo Pedido Freelance • Admin Yuuki',
      title: `Novo pedido no Estúdio: ${order.organizationName}`,
      bodyHtml: `
        <p style="margin:0 0 10px 0;"><strong>Protocolo:</strong> <span style="font-family:monospace;">${escapeHtml(order.trackingCode)}</span> &bull; <strong>Valor:</strong> ${escapeHtml(formatBrl(order.priceCents))}</p>
        <p style="margin:0 0 6px 0;"><strong>Responsável:</strong> ${escapeHtml(order.contactName)} (${escapeHtml(order.whatsapp)} &bull; ${escapeHtml(order.email)})</p>
        <p style="margin:0 0 6px 0;"><strong>Título:</strong> ${escapeHtml(order.title)}</p>
        <p style="margin:0 0 10px 0;"><strong>Link do vídeo bruto:</strong> <a href="${escapeHtml(order.rawExternalUrl)}" style="color:#FF7314;word-break:break-all;">${escapeHtml(order.rawExternalUrl)}</a></p>
        <div style="padding:12px 14px;border-radius:12px;background-color:#F8FAFC;border:1px solid #E2E8F0;">
          <p style="margin:0 0 4px 0;font-size:11px;font-weight:800;color:#64748B;text-transform:uppercase;">Mini-briefing</p>
          <p style="margin:0;white-space:pre-line;">${escapeHtml(order.briefingNotes)}</p>
        </div>
      `,
      ctaLabel: 'Abrir Painel Admin →',
      ctaUrl: adminUrl,
    });

    const [clientRes, adminRes] = await Promise.all([
      sendEmail({
        to: order.email,
        subject: `✓ Pedido recebido (${order.trackingCode}) — Estúdio de Edições Yuuki`,
        html: clientHtml,
      }),
      sendEmail({
        to: adminEmail,
        replyTo: order.email,
        subject: `🎬 Novo pedido avulso (${order.trackingCode}) — ${order.organizationName}`,
        html: adminHtml,
      }),
    ]);

    return { sent: clientRes.ok || adminRes.ok, clientRes, adminRes };
  }

  async function sendPreviewReadyEmail({ order, magicUrl }) {
    const cfg = getConfig();
    if (!cfg.enabled || !order?.email) return { sent: false, skipped: true };

    const html = wrapEmailLayout({
      preheader: `Sua edição "${order.title}" está pronta! Assista à prévia e libere o HD no Pix.`,
      badge: 'Edição Pronta • Estúdio Yuuki',
      title: `Seu vídeo editado está pronto! (${order.trackingCode})`,
      bodyHtml: `
        <p style="margin:0 0 12px 0;">Olá, <strong>${escapeHtml(order.contactName)}</strong>!</p>
        <p style="margin:0 0 14px 0;">Concluímos a edição do vídeo <strong>${escapeHtml(order.title)}</strong> para <strong>${escapeHtml(order.organizationName)}</strong>.</p>
        <p style="margin:0 0 14px 0;">Clique abaixo para conferir a prévia e realizar o Pix de <strong>${escapeHtml(formatBrl(order.priceCents))}</strong> para liberar o download final em HD sem marca d'água.</p>
        ${
          order.adminNotes
            ? `<div style="padding:12px 14px;border-radius:12px;background-color:#FFF5EE;border:1px solid #FFD7BA;margin-bottom:12px;">
                 <strong style="color:#C2410C;">Recado da Yuuki:</strong> ${escapeHtml(order.adminNotes)}
               </div>`
            : ''
        }
      `,
      ctaLabel: 'Ver prévia e liberar em HD →',
      ctaUrl: magicUrl,
    });

    const res = await sendEmail({
      to: order.email,
      subject: `🔒 Edição pronta! Assista à prévia (${order.trackingCode}) — Yuuki`,
      html,
    });
    return { sent: res.ok, res };
  }

  async function sendVideoReleasedEmail({ order, magicUrl }) {
    const cfg = getConfig();
    if (!cfg.enabled || !order?.email) return { sent: false, skipped: true };

    const html = wrapEmailLayout({
      preheader: `Pagamento confirmado! Baixe agora seu vídeo final em HD (${order.trackingCode}).`,
      badge: 'Entrega Liberada em HD • Estúdio Yuuki',
      title: `Download em HD liberado! (${order.trackingCode})`,
      bodyHtml: `
        <p style="margin:0 0 12px 0;">Olá, <strong>${escapeHtml(order.contactName)}</strong>!</p>
        <p style="margin:0 0 14px 0;">Seu pagamento foi confirmado e o arquivo final em alta qualidade de <strong>${escapeHtml(order.title)}</strong> já está liberado para download sem marca d'água.</p>
        <p style="margin:0 0 14px 0;">Depois de baixar, você também pode confirmar o recebimento direto na página e conferir nossa <strong>condição especial de contrato mensal</strong> para ${escapeHtml(order.organizationName)}.</p>
      `,
      ctaLabel: 'Baixar meu vídeo final em HD →',
      ctaUrl: magicUrl,
    });

    const res = await sendEmail({
      to: order.email,
      subject: `✅ Download em HD liberado (${order.trackingCode}) — Estúdio Yuuki`,
      html,
    });
    return { sent: res.ok, res };
  }

  return {
    isEnabled: () => getConfig().enabled,
    sendOrderReceivedEmails,
    sendPreviewReadyEmail,
    sendVideoReleasedEmail,
  };
}
