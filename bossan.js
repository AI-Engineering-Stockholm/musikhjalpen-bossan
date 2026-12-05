#!/usr/bin/env node
// bössan – öppnar AI Engineering Stockholms bössa för Musikhjälpen 2026.
// Inga beroenden, inga nätverksanrop, ingen telemetri. Den gör två saker:
// skriver ut ett hjärta och öppnar en hårdkodad https-länk i din webbläsare.
'use strict';

const { spawn } = require('child_process');
const os = require('os');

const BOSSA_URL = 'https://bossan.musikhjalpen.se/'; // TODO: byt till bössans egen adress när den är publicerad

const HEART = [
  '.XX...XX.',
  'XXXX.XXXX',
  'XXXXXXXXX',
  'XXXXXXXXX',
  '.XXXXXXX.',
  '..XXXXX..',
  '...XXX...',
  '....X....',
];

const args = process.argv.slice(2);
const useColor = process.stdout.isTTY && !('NO_COLOR' in process.env);
const red = (s) => (useColor ? `\x1b[38;2;255;77;94m${s}\x1b[0m` : s);
const dim = (s) => (useColor ? `\x1b[2m${s}\x1b[0m` : s);

if (args.includes('-h') || args.includes('--help')) {
  console.log('Användning: bossan [--print]\n\n  --print, -p   skriv bara ut länken, öppna ingen webbläsare');
  process.exit(0);
}

if (args.includes('-p') || args.includes('--print')) {
  console.log(BOSSA_URL);
  process.exit(0);
}

console.log('');
for (const row of HEART) {
  console.log('  ' + red(row.replace(/X/g, '██').replace(/\./g, '  ')));
}
console.log('');
console.log('  AI Engineering Stockholm skramlar för Musikhjälpen 2026');
console.log('  För psykisk hälsa i krig och kris');
console.log('');
console.log('  → Öppnar bössan i webbläsaren …');
console.log('  ' + dim(BOSSA_URL));
console.log('');

function isWsl() {
  return process.platform === 'linux' && os.release().toLowerCase().includes('microsoft');
}

function openers() {
  if (process.platform === 'darwin') return [['open', [BOSSA_URL]]];
  if (process.platform === 'win32') return [['rundll32', ['url.dll,FileProtocolHandler', BOSSA_URL]]];
  const list = [['xdg-open', [BOSSA_URL]]];
  if (isWsl()) list.unshift(['wslview', [BOSSA_URL]], ['cmd.exe', ['/c', 'start', '', BOSSA_URL]]);
  return list;
}

function tryOpen(list) {
  if (list.length === 0) {
    console.log('  Kunde inte öppna en webbläsare här. Öppna länken ovan själv.');
    return;
  }
  const [cmd, cmdArgs] = list[0];
  const child = spawn(cmd, cmdArgs, { stdio: 'ignore', detached: true });
  child.on('error', () => tryOpen(list.slice(1)));
  child.unref();
}

tryOpen(openers());
