// 語音朗讀：使用瀏覽器內建的 Web Speech API。
// 有哪些語言的語音取決於瀏覽器與作業系統（Chrome、Edge 內建線上的日語、韓語語音；
// iPhone、Mac 用系統的語音，可以另外下載比較自然的「加強版」「高品質」語音）。
import { useSyncExternalStore } from 'react';
import { enSpoken, isBasicEnVoice } from './enSpeech';
import { isBasicJaVoice, jaSpoken } from './jaSpeech';
import type { LangId } from './types';

const BCP: Record<LangId, string> = { en: 'en-US', ja: 'ja-JP', ko: 'ko-KR' };

let voices: SpeechSynthesisVoice[] = [];
let version = 0;
const subs = new Set<() => void>();

const synth = (): SpeechSynthesis | null =>
  typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;

function refresh() {
  voices = synth()?.getVoices() ?? [];
  version++;
  subs.forEach((f) => f());
}

const s0 = synth();
if (s0) {
  refresh();
  s0.addEventListener?.('voiceschanged', refresh);
}

const norm = (l: string) => l.toLowerCase().replace('_', '-');

export function voicesFor(lang: LangId): SpeechSynthesisVoice[] {
  return voices.filter((v) => norm(v.lang).startsWith(lang));
}

type VoiceInfo = Pick<SpeechSynthesisVoice, 'name' | 'lang' | 'voiceURI'>;

/** iPhone、Mac 內建的特效聲音：不適合拿來學發音 */
const NOVELTY = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Organ|Pipe Organ|Princess|Superstar|Trinoids|Whisper|Wobble|Zarvox)\b/i;
/** iPhone、Mac 的老式合成聲音（Eloquence 與早期的 MacinTalk），聽起來比較機械 */
const OLD = /^(Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Fred|Junior|Kathy|Ralph)\b/i;

/** iPhone、Mac 另外下載的語音：高品質 2、加強版 1、內建的 0（看 voiceURI，例如 com.apple.voice.enhanced.ja-JP.Kyoko） */
function quality(v: VoiceInfo): number {
  const id = `${v.voiceURI} ${v.name}`;
  return /premium/i.test(id) ? 2 : /enhanced/i.test(id) ? 1 : 0;
}

/** 是不是比較自然的「加強版」「高品質」語音（設定頁用來判斷要不要提示下載） */
export const isHighQuality = (v: VoiceInfo) => quality(v) > 0;

/** 語音好不好聽的分數：Chrome、Edge 的線上自然語音與 iPhone、Mac 的加強版語音優先，特效聲音排最後 */
export function voiceScore(v: VoiceInfo, lang: LangId): number {
  let s = 0;
  if (norm(v.lang) === BCP[lang].toLowerCase()) s += 2;
  if (/natural/i.test(v.name)) s += 4;
  if (/google/i.test(v.name)) s += 3;
  if (/online/i.test(v.name)) s += 1;
  s += [0, 4, 5][quality(v)];
  if (NOVELTY.test(v.name)) s -= 20;
  else if (OLD.test(v.name) || /eloquence/i.test(v.voiceURI)) s -= 3;
  return s;
}

/** 由好聽到不好聽排好（設定頁的語音選單也照這個順序） */
export function rankVoices<V extends VoiceInfo>(list: V[], lang: LangId): V[] {
  return list.slice().sort((a, b) => voiceScore(b, lang) - voiceScore(a, lang));
}

/** 使用者選的語音；沒選、或選的語音已經不在了，就挑最好聽的 */
export function pickVoice<V extends VoiceInfo>(list: V[], lang: LangId, preferred?: string): V | null {
  return list.find((v) => v.name === preferred) ?? rankVoices(list, lang)[0] ?? null;
}

export function bestVoice(lang: LangId, preferred?: string): SpeechSynthesisVoice | null {
  return pickVoice(voicesFor(lang), lang, preferred);
}

export function canSpeak(lang: LangId): boolean {
  return voicesFor(lang).length > 0;
}

let prefs: { rate: number; voices: Partial<Record<LangId, string>> } = { rate: 1, voices: {} };

/** 由存檔的設定同步過來（避免 tts 反過來依賴 store） */
export function setTtsPrefs(p: typeof prefs) {
  prefs = p;
}

/** 「M: …」「F: …」一行一句的對話稿（多益 Part 3／4）；一般的句子回傳 null */
export function scriptLines(text: string): { who: 'M' | 'F' | null; text: string }[] | null {
  if (!/^[MF]: /.test(text)) return null;
  return text.split('\n').map((l) => {
    const m = /^([MF]):\s*(.*)$/.exec(l);
    return m ? { who: m[1] as 'M' | 'F', text: m[2] } : { who: null, text: l };
  });
}

/**
 * 交給語音的文字。日文傳進來的是標了讀音的「漢字[よみ]」，容易唸錯的字會換成假名（jaSpeech.ts）；
 * 英文有兩種唸法的字會換成唸得對的寫法（enSpeech.ts）。
 */
const spoken = (text: string, lang: LangId, voice: VoiceInfo) => {
  const s = dropLabels(text);
  return lang === 'ja' ? jaSpoken(s, isBasicJaVoice(voice.name)) : lang === 'en' ? enSpoken(s, isBasicEnVoice(voice.name)) : s;
};

/** 「A: …？ B: …。」這種對話題，標示說話的人的字母不唸（韓文的 B 會唸成「비」，聽起來像「下雨」） */
export const dropLabels = (text: string): string => text.replace(/(^|[.?!。？！]\s*)[ABQ][:：]\s*/g, '$1');

/** 朗讀。日文請傳標了讀音的原文（「漢字[よみ]」），只傳漢字的話，有好幾種唸法的字可能會唸錯 */
export function speak(text: string, lang: LangId, o: { rate?: number } = {}): boolean {
  const lines = scriptLines(text);
  if (lines) return speakScript(lines, lang, undefined, o.rate);
  const s = synth();
  if (!s || !text) return false;
  const voice = bestVoice(lang, prefs.voices[lang]);
  if (!voice) return false;
  try {
    s.cancel();
    const u = new SpeechSynthesisUtterance(spoken(text, lang, voice));
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = (o.rate ?? 1) * prefs.rate;
    s.speak(u);
    return true;
  } catch {
    return false;
  }
}

export function stopSpeaking() {
  synth()?.cancel();
}

/**
 * 依序唸出一段對話（模擬考、多益 Part 3／4）。who 為 'M' 的台詞盡量換另一個語音、降低音高，聽得出是兩個人。
 * onEnd：整段唸完時呼叫；rate：語速倍率（慢速播放用）。
 */
export function speakScript(lines: { who: 'M' | 'F' | null; text: string }[], lang: LangId, onEnd?: () => void, rate = 1): boolean {
  const s = synth();
  if (!s || !lines.length) return false;
  const main = bestVoice(lang, prefs.voices[lang]);
  if (!main) return false;
  // 另一個人：挑另一個好聽的語音（不用特效聲音）；只有一個語音時用同一個、改變音高
  const other = rankVoices(voicesFor(lang), lang).find((v) => v.name !== main.name && !NOVELTY.test(v.name)) ?? main;
  try {
    s.cancel();
    lines.forEach((l, i) => {
      const male = l.who === 'M';
      const voice = male ? other : main;
      const u = new SpeechSynthesisUtterance(spoken(l.text, lang, voice));
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = prefs.rate * 0.95 * rate;
      u.pitch = male ? (other === main ? 0.75 : 0.9) : 1.1;
      if (i === lines.length - 1 && onEnd) u.onend = () => onEnd();
      s.speak(u);
    });
    return true;
  } catch {
    return false;
  }
}

/** 語音清單是非同步載入的；用這個 hook 讓畫面在載入後重新渲染 */
export function useVoices(): number {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => version,
  );
}

// ───────── 現在不方便聽：暫停聽力題 ─────────

const MUTE_KEY = 'trilingo.noListenUntil';

/** 聽力題暫停到什麼時候（毫秒）；沒有暫停回傳 0 */
export function listenMutedUntil(): number {
  try {
    const t = Number(localStorage.getItem(MUTE_KEY) || 0);
    return t > Date.now() ? t : 0;
  } catch {
    return 0;
  }
}

export const listenMuted = () => listenMutedUntil() > 0;

/** 暫停聽力題（預設一小時）：出題時改成看文字作答 */
export function muteListening(ms = 60 * 60 * 1000) {
  try {
    localStorage.setItem(MUTE_KEY, String(Date.now() + ms));
  } catch {
    /* 無痕模式：只在這一場有效 */
  }
}

export function unmuteListening() {
  try {
    localStorage.removeItem(MUTE_KEY);
  } catch {
    /* 沒有 localStorage 就不用清 */
  }
}
