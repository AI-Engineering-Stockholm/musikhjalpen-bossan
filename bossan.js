#!/usr/bin/env node
// bössan – öppnar AI Engineering in Stockholms bössa för Musikhjälpen 2026.
// Inga beroenden, inga nätverksanrop, ingen telemetri. Den gör två saker:
// skriver ut ett hjärta och öppnar en hårdkodad https-länk i din webbläsare.
'use strict';

const { spawn } = require('child_process');
const os = require('os');

const VERSION = '1.1.0';
const BOSSA_URL = 'https://bossan.musikhjalpen.se/'; // byts till bössans egen adress när den är publicerad
const REPO = 'github.com/AI-Engineering-Stockholm/musikhjalpen-bossan';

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

const BANNER = [
  '',
  '          ▄▄  ▄▄',
  '██████╗  ██████╗ ███████╗███████╗ █████╗ ███╗   ██╗',
  '██╔══██╗██╔═══██╗██╔════╝██╔════╝██╔══██╗████╗  ██║',
  '██████╔╝██║   ██║███████╗███████╗███████║██╔██╗ ██║',
  '██╔══██╗██║   ██║╚════██║╚════██║██╔══██║██║╚██╗██║',
  '██████╔╝╚██████╔╝███████║███████║██║  ██║██║ ╚████║',
  '╚═════╝  ╚═════╝ ╚══════╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝',
];

const args = process.argv.slice(2);
const useColor = process.stdout.isTTY && !('NO_COLOR' in process.env);
const rgb = (r, g, b) => (s) => (useColor ? `\x1b[38;2;${r};${g};${b}m${s}\x1b[0m` : s);
const red = rgb(255, 77, 94);
const dim = (s) => (useColor ? `\x1b[2m${s}\x1b[0m` : s);
const bold = (s) => (useColor ? `\x1b[1m${s}\x1b[0m` : s);

// Röd till korall, rad för rad.
function gradient(i, n) {
  const t = n > 1 ? i / (n - 1) : 0;
  const from = [255, 77, 94];
  const to = [255, 160, 110];
  return rgb(...from.map((c, k) => Math.round(c + (to[k] - c) * t)));
}

const heartRow = (row) => row.replace(/X/g, '██').replace(/\./g, '  ');

function printHeart() {
  console.log('');
  for (const row of HEART) console.log('  ' + red(heartRow(row)));
}

function printHelp() {
  console.log('');
  HEART.forEach((row, i) => {
    console.log('  ' + red(heartRow(row)) + '   ' + gradient(i, HEART.length)(BANNER[i]));
  });
  console.log('');
  console.log('  ' + bold('AI Engineering in Stockholm × Musikhjälpen 2026'));
  console.log('  För psykisk hälsa i krig och kris');
  console.log('');
  console.log('  ' + bold('Användning'));
  console.log('    npx -y github:AI-Engineering-Stockholm/musikhjalpen-bossan ' + dim('[flagga]'));
  console.log('');
  console.log('  ' + bold('Flaggor'));
  console.log('    ' + dim('(ingen)') + '          skriver ut hjärtat och öppnar bössan');
  console.log('    -p, --print      skriver bara ut länken');
  console.log('    -v, --version    visar versionen');
  console.log('    -h, --help       visar den här hjälpen');
  console.log('');
  console.log('  ' + dim('Källkod  ' + REPO));
  console.log('');
}

if (args.includes('-h') || args.includes('--help')) {
  printHelp();
  process.exit(0);
}

if (args.includes('-v') || args.includes('--version')) {
  console.log(VERSION);
  process.exit(0);
}

if (args.includes('-p') || args.includes('--print')) {
  console.log(BOSSA_URL);
  process.exit(0);
}

printHeart();
console.log('');
console.log('  AI Engineering in Stockholm skramlar för Musikhjälpen 2026');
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
