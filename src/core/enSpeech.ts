// 英文語音：同一個拼法、詞性不同就有兩種唸法的字（動詞 present 重音在後、名詞 present 重音在前）。
// 只唸一個字的時候語音看不出詞性，常常唸成另一個，學的人就會記錯重音；換成唸得出正確聲音的寫法再交給它。

/** Windows 內建的英文語音（離線、比較舊）。Chrome、Edge 的線上語音看得懂前後文，不用替它換 */
export const isBasicEnVoice = (name: string): boolean => /^Microsoft (Zira|David|Mark)\b/.test(name);

/** 每一種語音都換：換成的是真的英文字，聲音剛好就是要教的那個字 */
const ANY: Record<string, string> = {
  tear: 'tare', // 動詞「撕」；唸成名詞「眼淚」就錯了
  attribute: 'a tribute', // 動詞「歸因於」，重音在 tri
  invalid: 'in valid', // 形容詞「無效的」，重音在 val
  use: 'ewes', // 動詞「使用」，字尾唸 z；名詞「用途」才唸 s
  bow: 'bough', // 「鞠躬」，和 cow 押韻；「弓、蝴蝶結」才和 go 押韻
};

/** 只有 Windows 內建的語音才換：寫法是一個一個聽它的音素試出來的，別的語音不一定唸得對 */
const BASIC: Record<string, string> = {
  refuse: 're fuse',
  conserve: 'conserv',
  conduct: 'conduckt',
  present: 'prih zent',
  postulate: 'postulait',
  graduate: 'grajuait',
  coordinate: 'coordonait',
  initiate: 'inishiate',
  delegate: 'dela git', // 名詞「代表」
  contest: 'contestt',
  extract: 'ickstract',
  excuse: 'excuze', // 動詞「原諒」，字尾唸 z
  combine: 'combyne',
  construct: 'construckt',
  suspect: 'suspeckt',
  convict: 'convickt',
  rebel: 'ribell',
  associate: 'associ-ate',
  affect: 'affekt', // 唸成 AFfect 是另一個字（心理學的「情感」）
  content: 'con-tent', // 名詞「內容」，重音在前；重音在後是形容詞「滿足的」
};

/** 句子裡唸錯的（一樣只有 Windows 內建的語音） */
const SENTENCE: [RegExp, string][] = [
  [/\binvalid\b/g, 'in valid'],
  [/\bobject to\b/g, 'objekt to'],
  [/\bpostulate\b/g, 'postulait'],
  [/\bbroadcast live\b/g, 'broadcast lighve'],
  [/\b([Ee])xcuse me\b/g, '$1xcuze me'],
  [/\bpeople associate\b/g, 'people associ-ate'],
  // used to（以前常常、習慣於）唸 s，其他的 used 唸 z
  [/\bused\b(?! to\b)/g, 'ewesed'],
  // 動詞 use 唸 z；the use of 這種名詞唸 s，不動
  [/\b(to|please|can|will|should|could|may|must|not|now|longer|teenagers|calls) use\b/gi, '$1 ewes'],
  [/(^|[.!?] )Use\b(?= (?:a|an|the|this|these|another|your|only)\b)/g, '$1Ewes'],
];

/** 交給英文語音唸的文字。basic：用的是 Windows 內建的語音 */
export function enSpoken(text: string, basic = false): string {
  const word = ANY[text] ?? (basic ? BASIC[text] : undefined);
  if (word) return word;
  return basic ? SENTENCE.reduce((s, [re, to]) => s.replace(re, to), text) : text;
}
