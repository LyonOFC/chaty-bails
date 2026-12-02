#!/usr/bin/env node
/* Convierte un bot de WhatsApp (Baileys) para que funcione en Chaty SIN tocar su código:
   solo cambia la dependencia en package.json por chaty-bails (que se instala desde GitHub por https, sin git).
   Uso, dentro de la carpeta del bot:   node swap.js     y luego:   npm install
   Para volver al original:             node swap.js --undo */
const fs = require('fs'), path = require('path');
const SPEC = 'https://github.com/LyonOFC/chaty-bails/tarball/main';
const undo = process.argv.includes('--undo');
const dir = process.argv.slice(2).find(a => !a.startsWith('--')) || process.cwd();
const file = path.join(dir, 'package.json'), backup = path.join(dir, 'package.original.json');
const say = m => console.log('[chaty-bails] ' + m);
if (!fs.existsSync(file)) { say('No encuentro package.json en ' + dir); process.exit(1); }

if (undo) {
  if (!fs.existsSync(backup)) { say('No hay copia del package.json original (package.original.json).'); process.exit(1); }
  fs.copyFileSync(backup, file); fs.rmSync(backup); say('Listo: package.json original restaurado. Corre: npm install'); process.exit(0);
}
const raw = fs.readFileSync(file, 'utf8'); let pkg;
try { pkg = JSON.parse(raw); } catch (e) { say('El package.json no es un JSON válido.'); process.exit(1); }
const changed = [];
for (const sec of ['dependencies', 'devDependencies', 'optionalDependencies']) {
  const d = pkg[sec]; if (!d) continue;
  for (const [name, spec] of Object.entries(d)) {
    if (spec === SPEC || !(/baileys/i.test(name) || /baileys/i.test(String(spec)) || name === 'chaty-bails')) continue;
    d[name] = SPEC; changed.push(name);
  }
}
if (!changed.length) {
  const otras = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies }).filter(k => /whatsapp-web|wa-?automate|venom|open-wa|wppconnect/i.test(k));
  say(otras.length ? 'Este bot usa ' + otras.join(', ') + ', que no es Baileys: chaty-bails solo funciona con bots hechos con Baileys.' : 'No encontré Baileys en las dependencias de este bot (o ya está convertido).');
  process.exit(otras.length ? 1 : 0);
}
if (!fs.existsSync(backup)) fs.writeFileSync(backup, raw);
pkg.overrides = { ...(pkg.overrides || {}) }; for (const n of changed) pkg.overrides[n] = SPEC;   // también para librerías que dependan de Baileys
fs.writeFileSync(file, JSON.stringify(pkg, null, 2) + '\n');
for (const l of ['package-lock.json', 'npm-shrinkwrap.json', 'yarn.lock', 'pnpm-lock.yaml']) fs.rmSync(path.join(dir, l), { force: true });
say('Convertido: ' + changed.join(', ') + ' → chaty-bails');
say('Ahora corre:  npm install   y luego inicia tu bot como siempre.');
