// 檢查日文朗讀有沒有唸錯：把網站會朗讀的每一句交給 Windows 內建的日文語音唸（不出聲），
// 比對它回報的音和課程標註的讀音，列出唸錯的字。只能在裝了日文語音的 Windows 上跑，所以不放在 npm test 裡。
//
//   npm run check:speech            列出唸錯的字
//   npm run check:speech -- --fix   把唸錯的字收進 src/core/jaSpeech.ts 的 WINDOWS 清單，重跑到沒有新的為止
//
// Haruka、Ayumi、Ichiro、Sayaka 用的是同一套讀法，檢查一個就夠了。唸過的句子記在 node_modules/.cache，再跑一次很快。
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const LIST_FILE = join(root, 'src/core/jaSpeech.ts');
const CACHE = join(root, 'node_modules/.cache/trilingo-speech.json');
const VOICE = 'Microsoft Haruka Desktop';
const RE = /([㐀-鿿々]+)\[([^\]]+)\]/g;

// ───────── 假名 → 這個語音回報的音 ─────────
// 問號是它回報不出來的子音（じ、ち…），寫法照它給的
const SOUND = Object.fromEntries(
  (
    'あッア いィ うウ えッエ おッオ かカ きキ くク けケ こコ さサ しシ すス せセ そソ たタ ちチ つツ てテ とト なナ にニ ぬヌ ねネ のノ はハ ひヒイ ふフ へヘ ほホ ' +
    'まマ みミ むム めメ もモ やャ ゆュ よョ らラ りリ るル れレ ろロ わワ をッオ んンン がガ ぎギ ぐグ げゲ ごゴ ざザ じ?イ ずズ ぜゼ ぞゾ だダ ぢ?イ づズ でデ どド ' +
    'ばバ びビ ぶブ べベ ぼボ ぱパ ぴピ ぷプ ぺペ ぽポ っッ'
  )
    .split(' ')
    .map((x) => [x[0], x.slice(1)]),
);
const SOUND2 = Object.fromEntries(
  (
    'きゃキア きゅキウ きょキオ しゃ?ャ しゅ?ュ しょショ ちゃチャ ちゅ??ュ ちょ?ョ にゃニア にゅニウ にょニオ ひゃヒャ ひゅヒュ ひょヒョ みゃッッャ みゅッッュ みょッッョ ' +
    'りゃンャ りゅンュ りょリョ ぎゃギア ぎゅギウ ぎょギオ じゃ?ア じゅジュ じょジョ びゃビビャ びゅビビュ びょビビョ ぴゃパパャ ぴゅパパュ ぴょパパョ ' +
    'ふぁ??ア ふぃ??イ ふぇフエ ふぉフオ てぃテイ でぃディ うぃウィ うぇウェ うぉヲ しぇ?ジジエ じぇヂヂジジエ ちぇ??ジジエ ゔぁバ でゅデゥ どぅゥ'
  )
    .split(' ')
    .map((x) => [x.slice(0, 2), x.slice(2)]),
);
const VOWEL = { あ: 'かさたなはまやらわがざだばぱぁゃあ', い: 'きしちにひみりぎじぢびぴぃい', う: 'くすつぬふむゆるぐずづぶぷぅゅう', え: 'けせてねへめれげぜでべぺぇえ', お: 'こそとのほもよろをごぞどぼぽぉょお' };
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const hira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

/** 括號外面的「は」「へ」是助詞（唸 わ、え），還是單字的一部分（唸 は、へ）。before、after 是前後的原文 */
const inWord = (c, before, after) =>
  c === 'は'
    ? (!before && !after) || /を$/.test(before) || /^は(?:い(?:[、。！？!?\s]|$)|ず|じめ|っき|んこ|んです|がき|る[にかが]|ら[はし]|き(?:はき|と)|や(?:い|く|めに)|さみ|たら|な(?:$|[がを])|しか|しご(?:$|[をがにでの])|まぐり)/.test(c + after) ||
      (/お$/.test(before) && /^よ/.test(after)) || (/ご$/.test(before) && /^ん/.test(after)) || (/や$/.test(before) && /^り/.test(after)) || (/も$/.test(before) && /^や/.test(after)) ||
      (/て$/.test(before) && /^[まめ]/.test(after)) || (/ち$/.test(before) && /^だか/.test(after)) || (/おし$/.test(before) && /^らい/.test(after)) || (/き$/.test(before) && /^き/.test(after)) || (/ふくら$/.test(before) && /^ぎ/.test(after)) || (/^ら/.test(after) && /はら$/.test(before))
    : (!before && !after) || /^(?:ん(?:$|[^ぁ-ゖ]|で|し|こ)|や(?:[、。にのをがは]|$)|りくだ|そ(?:$|[をがにでのは]))/.test(after);

/** 一段假名該有的音（正規表示式）。around：括號外面的假名要看前後文，分出助詞 */
function soundOf(kana, around) {
  const k = hira(kana);
  let out = '';
  for (let i = 0; i < k.length; i++) {
    const c = k[i];
    const two = k.slice(i, i + 2);
    if (two in SOUND2) {
      out += esc(SOUND2[two]);
      i++;
    } else if (c === 'ー') {
      const v = Object.keys(VOWEL).find((x) => VOWEL[x].includes(k[i - 1]));
      out += v === 'お' ? '(?:ー|ッオ|ウ)' : v ? `(?:ー|${esc(SOUND[v])})` : 'ー?';
    } else if (around && kana[i] === 'は') out += inWord('は', around.before + k.slice(0, i), k.slice(i + 1) + around.after) ? 'ハ' : 'ワ';
    else if (around && kana[i] === 'へ') out += inWord('へ', around.before + k.slice(0, i), k.slice(i + 1) + around.after) ? 'ヘ' : 'ッエ';
    else if (c in SOUND) out += esc(SOUND[c]);
    else if (/[ゃゅょぁぃぅぇぉゎ]/.test(c)) out += '.{0,3}';
    else if (/[A-Za-z0-9０-９Ａ-Ｚａ-ｚ%％]/.test(c)) out += '.*';
    // 標點不發音
  }
  return out;
}

/** 切成「漢字＋讀音」與假名的小段 */
function pieces(text) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(RE)) {
    if (m.index > last) out.push({ t: text.slice(last, m.index) });
    out.push({ t: m[1], r: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ t: text.slice(last) });
  return out;
}
const whole = (parts) => new RegExp(`^${parts.join('').replace(/ィウ/g, '(?:ィウ|ュウ)')}$`); // 言う唸成 ゆう 也對

/** 哪幾段漢字唸錯了；都對回傳空陣列 */
function misread(text, heard) {
  const got = heard.replace(/[_+'\s]/g, '');
  const ps = pieces(text);
  const join = (list) => list.map((p) => p.t).join('');
  const want = ps.map((p, i) => soundOf(p.r ?? p.t, p.r ? null : { before: join(ps.slice(0, i)), after: join(ps.slice(i + 1)) }));
  if (whole(want).test(got)) return [];
  // 把一兩段換成「唸什麼都可以」後整句就對得上，就是那幾段唸錯
  const idx = [...ps.keys()];
  const tries = [...idx.map((i) => [i]), ...idx.flatMap((i) => idx.filter((j) => j > i).map((j) => [i, j]))];
  for (const bad of tries) {
    const m = whole(want.map((w, i) => (bad.includes(i) ? '(.{0,24}?)' : w))).exec(got);
    if (!m) continue;
    return bad.map((i, k) => {
      const at = ps[i].r ? i : ps.findIndex((p, j) => j > i && p.r); // 假名多唸了：是後面那段漢字的問題
      const next = ps[at + 1];
      return at < 0 ? null : { chunk: `${ps[at].t}[${ps[at].r}]`, next: next && !next.r && /^[ぁ-ゖ]/.test(next.t) ? next.t[0] : '', got: m[k + 1] };
    }).filter(Boolean);
  }
  return ps.filter((p) => p.r).map((p) => ({ chunk: `${p.t}[${p.r}]`, next: '', got: '？' }));
}

// ───────── 唸 ─────────

function readPart(lines) {
  const dir = mkdtempSync(join(tmpdir(), 'trilingo-speech-'));
  const [input, output] = [join(dir, 'in.txt'), join(dir, 'out.txt')];
  writeFileSync(input, lines.join('\n') + '\n');
  return new Promise((done, fail) => {
    const p = spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', join(root, 'scripts/speech.ps1'), '-In', input, '-Out', output, '-Voice', VOICE]);
    let err = '';
    p.stderr.on('data', (d) => (err += d));
    p.on('exit', (code) => {
      const out = code === 0 && existsSync(output) ? readFileSync(output, 'utf8').split(/\r?\n/).slice(0, lines.length) : null;
      rmSync(dir, { recursive: true, force: true });
      if (out?.length === lines.length) done(out);
      else fail(new Error(`語音沒有唸完（電腦可能沒有「${VOICE}」）：${err.slice(0, 300)}`));
    });
  });
}

/** 唸過的直接用上次的結果，其他的分給幾個行程一起唸 */
async function readAll(texts, cache) {
  const todo = [...new Set(texts)].filter((t) => !(t in cache));
  if (!todo.length) return;
  const n = Math.min(6, Math.ceil(todo.length / 40));
  const size = Math.ceil(todo.length / n);
  const parts = Array.from({ length: n }, (_, i) => todo.slice(i * size, (i + 1) * size)).filter((p) => p.length);
  const heard = (await Promise.all(parts.map(readPart))).flat();
  todo.forEach((t, i) => (cache[t] = heard[i]));
  mkdirSync(dirname(CACHE), { recursive: true });
  writeFileSync(CACHE, JSON.stringify(cache));
}

// ───────── 主程式 ─────────

/** 把唸錯的段落寫成清單：常常唸錯的整個收，只有後面接某個字才錯的寫成「漢字[よみ]＋那個字」 */
function listOf(fails, texts) {
  const nexts = new Map();
  for (const t of texts)
    for (const m of t.matchAll(RE)) {
      const rest = t.slice(m.index + m[0].length).replace(RE, '$1');
      nexts.set(m[0], (nexts.get(m[0]) ?? new Set()).add(/^[ぁ-ゖ]/.test(rest) ? rest[0] : ''));
    }
  const out = [];
  for (const [chunk, bad] of [...fails].sort((a, b) => (a[0] < b[0] ? -1 : 1))) {
    const fine = [...(nexts.get(chunk) ?? [])].some((n) => !bad.has(n));
    if (bad.has('') || bad.size >= 3 || !fine) out.push(chunk);
    else out.push(...[...bad].sort().map((n) => chunk + n));
  }
  return out;
}

const fix = process.argv.includes('--fix');
if (process.platform !== 'win32') {
  console.log('這個檢查要用 Windows 內建的日文語音，其他系統跳過');
  process.exit(0);
}
const open = () =>
  createServer({ root, configFile: false, logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false, watch: null }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } });
const server = await open();
const { spokenJa } = await server.ssrLoadModule('/scripts/spoken-ja.ts');
const texts = spokenJa();
await server.close();

const cache = existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, 'utf8')) : {};
const fails = new Map();
for (let round = 1; ; round++) {
  const s = await open(); // 清單改過要重新載入
  const { jaSpoken } = await s.ssrLoadModule('/src/core/jaSpeech.ts');
  await s.close();
  const say = texts.map((t) => jaSpoken(t, true));
  await readAll(say, cache);
  const wrong = texts.map((t, i) => ({ t, say: say[i], bad: misread(t, cache[say[i]]) })).filter((x) => x.bad.length);
  console.log(`${texts.length} 句，唸錯 ${wrong.length} 句`);
  if (!fix || round > 8) {
    for (const x of wrong.slice(0, 60)) console.log(`  ${x.bad.map((b) => `${b.chunk}${b.next} 唸成 ${b.got}`).join('、')}　${x.t}`);
    if (wrong.length) console.log('用 --fix 可以自動收進 src/core/jaSpeech.ts 的清單');
    process.exit(wrong.length ? 1 : 0);
  }
  let added = 0;
  for (const { bad } of wrong)
    for (const b of bad) {
      const set = fails.get(b.chunk) ?? new Set();
      if (!set.has(b.next)) added++;
      fails.set(b.chunk, set.add(b.next));
    }
  if (!added) process.exit(wrong.length ? 1 : 0);
  // 原本就在清單上的留著，只加新的
  const src = readFileSync(LIST_FILE, 'utf8');
  const old = /const WINDOWS = `([^`]*)`/.exec(src)[1].split(/\s+/).filter(Boolean);
  const all = [...new Set([...old, ...listOf(fails, texts)])];
  const slim = all.filter((e) => !all.some((o) => o !== e && o.endsWith(']') && e.startsWith(o))).sort();
  const lines = [''];
  for (const e of slim) {
    if (lines.at(-1).length + e.length > 150) lines.push('');
    lines[lines.length - 1] += (lines.at(-1) ? ' ' : '') + e;
  }
  writeFileSync(LIST_FILE, src.replace(/const WINDOWS = `[^`]*`/, () => `const WINDOWS = \`\n${lines.join('\n')}\n\``));
  console.log(`  清單新增 ${added} 項，再唸一次`);
}
