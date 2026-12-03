# chaty-bails

La Baileys "de mentira" para **Chaty**. Misma API que `@whiskeysockets/baileys`: **cualquier bot de WhatsApp hecho con Baileys funciona en Chaty sin cambiar su código**; solo cambia la dependencia. Corre en cualquier servidor con Node 18+: tu PC, Termux, Railway, Render, un VPS…

## Convertir un bot (cualquiera)
Dentro de la carpeta del bot:
```
curl -sL https://raw.githubusercontent.com/LyonOFC/chaty-bails/main/swap.js | node
npm install
```
`swap.js` cambia la dependencia de Baileys en el `package.json` por `chaty-bails` (se instala por https desde GitHub, no necesita `git`) y borra los locks. A mano sería esta línea:
```json
"@whiskeysockets/baileys": "https://github.com/LyonOFC/chaty-bails/tarball/main"
```
Para volver al bot original de WhatsApp: `node swap.js --undo` (copia `swap.js` a la carpeta del bot) y `npm install`.

## Vincular (código de 8 caracteres, sin URLs)
El bot pide el código como en cualquier bot de WhatsApp (`requestPairingCode(numero)`) y muestra **CHAT-BOTS**. En Chaty llega un aviso de la cuenta oficial «Chaty»: abre **Dispositivos vinculados** (o escribe el código en ese chat) y el bot queda conectado. El bot no configura ninguna dirección: la librería ya sabe a dónde conectarse.

## Qué funciona en Chaty
| Funciona | Se convierte en texto | Se ignora sin romper el bot |
|---|---|---|
| texto, fotos, stickers, citar (responder), editar, borrar, leer grupos y miembros, escribir por número | video, audio, documentos, ubicación, contactos, encuestas, botones | reacciones, administrar grupos, foto de perfil, estados |

Además trae `makeInMemoryStore`, `PHONENUMBER_MCC`, `useMultiFileAuthState`, `makeCacheableSignalKeyStore`, `Browsers`, `proto`, `generateWAMessageFromContent`, `relayMessage`, utilidades de JID, y funciona con `require` y con `import`. Cualquier función que el bot pida y no exista aquí no hace nada en vez de romperlo.

## Si el bot no responde
Inícialo con `CHATY_DEBUG=1 npm start`: muestra cada mensaje que llega (`← mensaje de…`), cada respuesta que sale (`→ enviado`) y los errores de la conexión con la API.

## Cómo se conecta
`bot → API Baileys (chaty-baileys.vercel.app) → Chaty`. La conexión con la API es en vivo (llegan al instante, con latido cada 3 s): si se corta en silencio, el bot lo detecta y reconecta solo. Para usar otra API: `CHATY_BAILS_SERVER=https://tu-api` o `makeWASocket({ server })`.
