'use strict';
/* Piezas para que los bots de WhatsApp (Baileys) funcionen sin cambiar su código. */
const U = require('./utils');

// Códigos de país: los bots comprueban el número con Object.keys(PHONENUMBER_MCC)
const CODES = '1 7 20 27 30 31 32 33 34 36 39 40 41 43 44 45 46 47 48 49 51 52 53 54 55 56 57 58 60 61 62 63 64 65 66 81 82 84 86 90 91 92 93 94 95 98 211 212 213 216 218 220 221 222 223 224 225 226 227 228 229 230 231 232 233 234 235 236 237 238 239 240 241 242 243 244 245 246 248 249 250 251 252 253 254 255 256 257 258 260 261 262 263 264 265 266 267 268 269 290 291 297 298 299 350 351 352 353 354 355 356 357 358 359 370 371 372 373 374 375 376 377 378 380 381 382 383 385 386 387 389 420 421 423 500 501 502 503 504 505 506 507 508 509 590 591 592 593 594 595 596 597 598 599 670 672 673 674 675 676 677 678 679 680 681 682 683 685 686 687 688 689 690 691 692 850 852 853 855 856 880 886 960 961 962 963 964 965 966 967 968 970 971 972 973 974 975 976 977 992 993 994 995 996 998'.split(' ');
const PHONENUMBER_MCC = Object.fromEntries(CODES.map(c => [c, 100]));

// makeInMemoryStore: guarda en memoria los mensajes y contactos que ve el bot (como el de Baileys)
function makeInMemoryStore() {
  const messages = {}, contacts = {}, chats = {};
  const bucket = jid => messages[jid] || (messages[jid] = { array: [], get(id) { return this.array.find(m => m.key && m.key.id === id); }, upsert(m) { this.array.push(m); if (this.array.length > 200) this.array.shift(); }, toJSON() { return this.array; } });
  const store = {
    messages, contacts, chats, state: { connection: 'close' },
    bind(ev) {
      ev.on('messages.upsert', ({ messages: ms }) => { for (const m of ms || []) {
        bucket(m.key.remoteJid).upsert(m);
        const who = m.key.participant || m.key.remoteJid; if (who && !contacts[who]) contacts[who] = { id: who, name: m.pushName || who.split('@')[0] };
        chats[m.key.remoteJid] = { id: m.key.remoteJid, conversationTimestamp: m.messageTimestamp }; } });
      ev.on('connection.update', u => { if (u.connection) store.state.connection = u.connection; });
    },
    async loadMessage(jid, id) { return bucket(jid).get(id); },
    async fetchMessageInfo() { return undefined; },
    writeToFile() {}, readFromFile() {}, toJSON() { return { chats, contacts, messages }; }, fromJSON() {}
  };
  return store;
}

// generateWAMessageFromContent / relayMessage: lo básico (texto e imagen)
const generateWAMessageFromContent = (jid, content, opts = {}) => ({ key: { remoteJid: jid, fromMe: true, id: U.generateMessageID() }, message: content, messageTimestamp: U.unixTimestampSeconds(), ...opts });
const textOf = m => m && (m.conversation || (m.extendedTextMessage && m.extendedTextMessage.text) || (m.imageMessage && m.imageMessage.caption) || (m.videoMessage && m.videoMessage.caption) || '');

// Cualquier cosa que Chaty no tenga (o que un bot pida y no exista aquí) no debe romper el bot
const stub = new Proxy(function () {}, { get: (t, k) => (k === 'then' || typeof k === 'symbol' ? undefined : stub), apply: () => undefined, construct: () => ({}) });

module.exports = { PHONENUMBER_MCC, makeInMemoryStore, generateWAMessageFromContent, textOf, stub };
