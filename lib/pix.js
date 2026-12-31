import QRCode from 'qrcode';

function stripAccentsUpper(value, maxLen) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase()
    .slice(0, maxLen);
}

function tlv(id, value) {
  const str = String(value);
  const byteLen = Buffer.byteLength(str, 'utf8');
  return `${id}${String(byteLen).padStart(2, '0')}${str}`;
}

/**
 * CRC16-CCITT (polynomial 0x1021, initial value 0xFFFF) as required by Banco Central Pix EMVCo spec.
 */
export function crc16Ccitt(payload) {
  let crc = 0xffff;
  const bytes = Buffer.from(payload, 'utf8');
  for (let i = 0; i < bytes.length; i += 1) {
    crc ^= bytes[i] << 8;
    for (let j = 0; j < 8; j += 1) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function normalizePixKey(rawKey, keyType = '') {
  const key = String(rawKey || '').trim();
  if (!key) return '';
  if (keyType === 'cnpj' || keyType === 'cpf') {
    return key.replace(/\D/g, '');
  }
  if (keyType === 'telefone') {
    const digits = key.replace(/\D/g, '');
    if (!digits) return '';
    return digits.startsWith('55') && digits.length >= 12 ? `+${digits}` : `+55${digits}`;
  }
  if (keyType === 'email') {
    return key.toLowerCase();
  }
  return key;
}

/**
 * Generates an official Brazilian Pix BR Code (EMVCo) copy-and-paste payload string.
 */
export function generatePixPayload({
  pixKey,
  pixKeyType = 'cnpj',
  merchantName = 'YUUKI MARKETING EDUC',
  merchantCity = 'GUARULHOS',
  amountCents = 0,
  txid = '***',
  description = '',
}) {
  const normalizedKey = normalizePixKey(pixKey, pixKeyType);
  if (!normalizedKey) return '';

  const cleanName = stripAccentsUpper(merchantName || 'YUUKI MARKETING', 25) || 'YUUKI MARKETING';
  const cleanCity = stripAccentsUpper(merchantCity || 'GUARULHOS', 15) || 'GUARULHOS';
  const cleanTxid =
    String(txid || '***')
      .replace(/[^a-zA-Z0-9*]/g, '')
      .slice(0, 25) || '***';
  const cleanDesc = stripAccentsUpper(description, 40);

  let merchantAccountInfo = tlv('00', 'br.gov.bcb.pix') + tlv('01', normalizedKey);
  if (cleanDesc) {
    merchantAccountInfo += tlv('02', cleanDesc);
  }

  let payload =
    tlv('00', '01') +
    tlv('26', merchantAccountInfo) +
    tlv('52', '0000') +
    tlv('53', '986');

  if (Number.isInteger(amountCents) && amountCents > 0) {
    payload += tlv('54', (amountCents / 100).toFixed(2));
  }

  payload +=
    tlv('58', 'BR') +
    tlv('59', cleanName) +
    tlv('60', cleanCity) +
    tlv('62', tlv('05', cleanTxid)) +
    '6304';

  return payload + crc16Ccitt(payload);
}

export async function generatePixQrSvg(payload) {
  if (!payload) return '';
  return QRCode.toString(payload, {
    type: 'svg',
    errorCorrectionLevel: 'M',
    margin: 1,
    width: 220,
    color: {
      dark: '#0F172A',
      light: '#FFFFFF',
    },
  });
}
