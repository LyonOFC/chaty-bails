'use strict';
/* chaty-bails: Baileys "de mentira" para Chaty. Misma API que @whiskeysockets/baileys, así un bot de WhatsApp
   funciona en Chaty sin cambiar su código (solo se cambia la dependencia). */
const { makeWASocket } = require('./lib/socket');
const U = require('./lib/utils');
const A = require('./lib/auth');
const C = require('./lib/constants');
const K = require('./lib/compat');

const formatPairingCode = c => String(c || '').replace(/(.{4})(?=.)/g, '$1-');   // CHATBOTS -> CHAT-BOTS
const fetchLatestBaileysVersion = async () => ({ version: C.VERSION, isLatest: true });
const fetchLatestWaWebVersion = fetchLatestBaileysVersion;
const proto = new Proxy({ WebMessageInfo: { fromObject: x => x, create: x => x } }, { get: (t, k) => (k in t ? t[k] : typeof k === 'symbol' ? undefined : { fromObject: x => x, create: x => x, encode: x => x, decode: x => x }) });
const getContentType = m => m && Object.keys(m).find(k => k !== 'messageContextInfo' && k !== 'senderKeyDistributionMessage');
const normalizeMessageContent = m => m;
const extractMessageContent = m => m;
const downloadContentFromMessage = async (m) => {
  const b = Buffer.from(m._b64 || String(m.url || '').split(',')[1] || '', 'base64');
  return (async function* () { yield b; })();
};
const downloadMediaMessage = async (msg, type) => {
  const c = msg.message || msg, k = getContentType(c), b = c[k] && (c[k]._b64 || String(c[k].url || '').split(',')[1]);
  if (!b) throw new Error('El mensaje no tiene archivo');
  return type === 'stream' ? (async function* () { yield Buffer.from(b, 'base64'); })() : Buffer.from(b, 'base64');
};
const Mimetype = { png: 'image/png', jpeg: 'image/jpeg', webp: 'image/webp' };
const { makeInMemoryStore, PHONENUMBER_MCC, generateWAMessageFromContent } = K;
const isChatyBails = true, version = '1.0.0';
const { DisconnectReason, Browsers, S_WHATSAPP_NET, delay, generateMessageID, unixTimestampSeconds, jidDecode, jidEncode, jidNormalizedUser, isJidGroup, isJidUser, isJidBroadcast, isJidStatusBroadcast, areJidsSameUser, phoneOf, toBaileysContent, fromBaileysContent } = U;
const { useMultiFileAuthState, makeCacheableSignalKeyStore, initAuthCreds } = A;

// Todo lo que un bot pida y aquí no exista devuelve algo que no hace nada (así el bot no se rompe)
module.exports = new Proxy(makeWASocket, { get: (t, k) => (k in t || typeof k === 'symbol' || k === 'then' ? t[k] : K.stub) });
module.exports.default = makeWASocket;
module.exports.makeWASocket = makeWASocket;
module.exports.DisconnectReason = DisconnectReason;
module.exports.Browsers = Browsers;
module.exports.S_WHATSAPP_NET = S_WHATSAPP_NET;
module.exports.delay = delay;
module.exports.generateMessageID = generateMessageID;
module.exports.unixTimestampSeconds = unixTimestampSeconds;
module.exports.jidDecode = jidDecode;
module.exports.jidEncode = jidEncode;
module.exports.jidNormalizedUser = jidNormalizedUser;
module.exports.isJidGroup = isJidGroup;
module.exports.isJidUser = isJidUser;
module.exports.isJidBroadcast = isJidBroadcast;
module.exports.isJidStatusBroadcast = isJidStatusBroadcast;
module.exports.areJidsSameUser = areJidsSameUser;
module.exports.phoneOf = phoneOf;
module.exports.toBaileysContent = toBaileysContent;
module.exports.fromBaileysContent = fromBaileysContent;
module.exports.useMultiFileAuthState = useMultiFileAuthState;
module.exports.makeCacheableSignalKeyStore = makeCacheableSignalKeyStore;
module.exports.initAuthCreds = initAuthCreds;
module.exports.formatPairingCode = formatPairingCode;
module.exports.fetchLatestBaileysVersion = fetchLatestBaileysVersion;
module.exports.fetchLatestWaWebVersion = fetchLatestWaWebVersion;
module.exports.proto = proto;
module.exports.getContentType = getContentType;
module.exports.normalizeMessageContent = normalizeMessageContent;
module.exports.extractMessageContent = extractMessageContent;
module.exports.downloadContentFromMessage = downloadContentFromMessage;
module.exports.downloadMediaMessage = downloadMediaMessage;
module.exports.Mimetype = Mimetype;
module.exports.makeInMemoryStore = makeInMemoryStore;
module.exports.PHONENUMBER_MCC = PHONENUMBER_MCC;
module.exports.generateWAMessageFromContent = generateWAMessageFromContent;
module.exports.isChatyBails = isChatyBails;
module.exports.version = version;
