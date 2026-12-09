// 真實照片和真人錄音：檔案都在、大小合理、出處和授權都寫了，題目引用的照片都存在。
import { describe, expect, it } from 'vitest';
import { DICTATION, audioLicense, speakerUrl } from '../src/content/dictation';
import { DRILL_P1 } from '../src/content/en-drill-p1';
import { EN_MOCKS } from '../src/content/en-mock';
import { PHOTOS } from '../src/content/photos';
import type { LangId } from '../src/core/types';
import { checkDictation, dictLevel } from '../src/engine/dictation';
import { furiPlain, furiSegs, hasKanji } from '../src/engine/furigana';

// 用動態字串引用 node:fs，就不需要為測試安裝 Node 的型別定義（同 content.test.ts）
type Fs = {
  existsSync(p: string): boolean;
  readdirSync(p: string): string[];
  readFileSync(p: string): Uint8Array;
};
const loadFs = async () => (await import(/* @vite-ignore */ `node:${'fs'}`)) as Fs;

/** JPEG 的寬高（讀 SOF 區段） */
function jpegSize(b: Uint8Array): [number, number] | null {
  if (b[0] !== 0xff || b[1] !== 0xd8) return null;
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) return null;
    const m = b[i + 1];
    const len = (b[i + 2] << 8) | b[i + 3];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [(b[i + 7] << 8) | b[i + 8], (b[i + 5] << 8) | b[i + 6]];
    i += 2 + len;
  }
  return null;
}

const LANGS: LangId[] = ['en', 'ja', 'ko'];
const KANA = /^[ぁ-ゖァ-ヺー]+$/;

describe('真實照片（多益 Part 1）', () => {
  it('每張照片都有檔案，寬高和資料一致，也註明了作者和出處', async () => {
    const fs = await loadFs();
    const dir = 'public/photos/part1';
    for (const [id, p] of Object.entries(PHOTOS)) {
      const f = `${dir}/${id}.jpg`;
      expect(fs.existsSync(f), f).toBe(true);
      const b = fs.readFileSync(f);
      expect(b.length, f).toBeLessThan(200_000);
      expect(jpegSize(b), f).toEqual([p.w, p.h]);
      expect(Math.max(p.w, p.h), id).toBeLessThanOrEqual(960);
      expect(p.alt.length, id).toBeGreaterThan(4);
      expect(p.by.trim(), id).not.toBe('');
      expect(p.url, id).toMatch(/^https:\/\/(stocksnap\.io\/photo\/|wordpress\.org\/photos\/photo\/)/);
    }
    // 資料夾裡沒有多出來、沒人用的照片
    for (const f of fs.readdirSync(dir)) expect(PHOTOS[f.replace(/\.jpg$/, '')], f).toBeDefined();
  });

  it('照片題引用的照片都存在；模擬考和練習用的照片不重複（練過的照片不會出現在模擬考）', () => {
    const inMocks = EN_MOCKS.flatMap((m) => m.sections.flatMap((s) => s.groups.flatMap((g) => (g.photo ? [g.photo] : []))));
    const inDrill = DRILL_P1.flatMap((u) => u.items.flatMap((it) => (it.kind === 'qa' && it.photo ? [it.photo] : [])));
    expect(inDrill.length).toBeGreaterThanOrEqual(10);
    for (const id of [...inMocks, ...inDrill]) expect(PHOTOS[id], id).toBeDefined();
    const all = [...inMocks, ...inDrill];
    expect(new Set(all).size, '同一張照片用了兩次').toBe(all.length);
    // 每張照片都有用到
    expect([...new Set(all)].sort()).toEqual(Object.keys(PHOTOS).sort());
  });

  it('練習的照片題：四個選項是不同的英文句子，第一個（正解）有翻譯', () => {
    for (const u of DRILL_P1)
      for (const it of u.items) {
        if (it.kind !== 'qa') continue;
        expect(it.photo, it.id).toBeTruthy();
        expect(it.opts.length, it.id).toBe(4);
        expect(new Set(it.opts).size, it.id).toBe(4);
        for (const o of it.opts) expect(o, it.id).toMatch(/^[A-Z][^[\]{}]*[.?!]$/);
        expect(it.q, it.id).toBe(it.opts[it.a]);
        expect(it.t, it.id).toBeTruthy();
      }
  });
});

describe('真人聽寫的錄音', () => {
  it('每一句都有錄音檔（MP3），資料夾裡沒有多餘的檔案', async () => {
    const fs = await loadFs();
    for (const lang of LANGS) {
      const dir = `public/audio/dict/${lang}`;
      const files = new Set(DICTATION[lang].map((it) => `${it.file}.mp3`));
      expect(files.size, `${lang} 有重複的檔名`).toBe(DICTATION[lang].length);
      for (const f of files) {
        const p = `${dir}/${f}`;
        expect(fs.existsSync(p), p).toBe(true);
        const b = fs.readFileSync(p);
        expect(b.length, p).toBeGreaterThan(3_000);
        expect(b.length, p).toBeLessThan(250_000);
        // ID3 標籤或 MPEG 音框開頭
        const id3 = b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33;
        const frame = b[0] === 0xff && (b[1] & 0xe0) === 0xe0;
        expect(id3 || frame, p).toBe(true);
      }
      for (const f of fs.readdirSync(dir)) expect(files.has(f), `${dir}/${f} 沒有用到`).toBe(true);
    }
  });

  it('每種語言都有足夠的句子，原文不重複，短句、中等、長句都有', () => {
    for (const lang of LANGS) {
      const list = DICTATION[lang];
      expect(list.length, lang).toBeGreaterThanOrEqual(50);
      expect(new Set(list.map((it) => it.text)).size, `${lang} 原文重複`).toBe(list.length);
      for (const lv of [1, 2, 3] as const) expect(list.filter((it) => dictLevel(lang, it.text) === lv).length, `${lang} 長度 ${lv}`).toBeGreaterThanOrEqual(10);
    }
  });

  it('出處和授權：Tatoeba 註明句子編號、提供者和錄音者；Pansori 註明演講者和影片', () => {
    const tatoebaVoices: Record<LangId, string[]> = { en: ['CK'], ja: ['Mizu', 'huizi99', 'yomi'], ko: [] };
    for (const lang of LANGS)
      for (const it of DICTATION[lang]) {
        const where = `${lang}/${it.file}`;
        expect(it.by.trim(), where).not.toBe('');
        if (lang === 'ko') {
          expect(it.src, where).toBe('pansori');
          expect(it.vid, where).toMatch(/^[\w-]{11}$/);
          expect(it.file, where).toBe(`${it.vid}-${it.file.slice(-4)}`);
          // 授權是 ND（禁止改作）：不附翻譯
          expect(it.zh, where).toBeUndefined();
          expect(audioLicense(it).name, where).toBe('CC BY-NC-ND 4.0');
        } else {
          expect(it.src, where).toBe('tatoeba');
          expect(it.file, where).toBe(String(it.sid));
          expect(it.owner?.trim(), where).toBeTruthy();
          expect(tatoebaVoices[lang], where).toContain(it.by);
          expect(it.zh?.trim(), where).toBeTruthy();
          expect(audioLicense(it).name, where).toBe(lang === 'en' ? 'CC BY-NC-ND 3.0' : 'CC BY-NC 4.0');
        }
        expect(speakerUrl(it), where).toMatch(/^https?:\/\//);
      }
  });

  it('韓文照語料庫的逐字稿：只有韓文和空格', () => {
    for (const it of DICTATION.ko) expect(it.text, it.file).toMatch(/^[가-힣]+( [가-힣]+)*$/);
  });

  it('日文：每個漢字都標了讀音，讀音只有假名', () => {
    for (const it of DICTATION.ja) {
      expect(furiPlain(it.text), it.file).not.toMatch(/[[\]/]/);
      for (const seg of furiSegs(it.text)) {
        if (!seg.r) expect(hasKanji(seg.t), `${it.file}：「${seg.t}」沒有標讀音`).toBe(false);
        else for (const r of seg.r.split('/')) expect(r, `${it.file}：${seg.t}`).toMatch(KANA);
      }
    }
  });

  it('照原文打（日文打漢字或全部打讀音）一定是滿分', () => {
    for (const lang of LANGS)
      for (const it of DICTATION[lang]) {
        const plain = lang === 'ja' ? furiPlain(it.text) : it.text;
        expect(checkDictation(lang, it.text, plain).perfect, `${lang}/${it.file}`).toBe(true);
        if (lang !== 'ja') continue;
        // 每個漢字都打成讀音（有兩種讀法的字兩種都試）
        const segs = furiSegs(it.text);
        const alts = Math.max(1, ...segs.map((s) => (s.r ? s.r.split('/').length : 1)));
        for (let k = 0; k < alts; k++) {
          const kana = segs.map((s) => (s.r ? (s.r.split('/')[k] ?? s.r.split('/')[0]) : s.t)).join('');
          expect(checkDictation('ja', it.text, kana).perfect, `${it.file}：${kana}`).toBe(true);
        }
      }
  });
});
