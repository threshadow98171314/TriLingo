import { describe, expect, it } from 'vitest';
import { COURSE_LIST } from '../src/content/all';
import { en, ja, jaList, ko } from '../src/content/dsl';
import type { VocabItem } from '../src/core/types';
import { buildCorpus, corpusOfCourse, examplesOf, matcherOf, type CorpusEntry } from '../src/engine/examples';
import { isVocab } from '../src/engine/exercises';

describe('單字清單的更多例句', () => {
  it('意思之後可以寫好幾組「例句|翻譯」，※ 開頭是補充說明', () => {
    const [w] = jaList(`
      会議[かいぎ]|會議|会議[かいぎ]が始[はじ]まる。|會議開始。|会議[かいぎ]に出[で]る。|出席會議。|※也可以說ミーティング
    `);
    expect(w.ex?.s).toBe('会議が始まる。');
    expect(w.more?.map((x) => x.t)).toEqual(['出席會議。']);
    expect(w.note).toBe('也可以說ミーティング');
  });

  it('沒有更多例句時不放 more 欄位', () => {
    const [w] = jaList('駅[えき]|車站|駅[えき]はどこですか。|車站在哪裡？');
    expect(w.more).toBeUndefined();
  });
});

describe('從課程句子裡找例句', () => {
  const id = (x: VocabItem, k: string) => ({ ...x, id: `t:${k}` });

  it('日文用讀音比對：同字不同音不會配錯', () => {
    const corpus = buildCorpus('ja', [
      id(ja('a', 'a', '気配[きくば]りが上手[じょうず]だ。|很會體貼人。'), '1'),
      id(ja('b', 'b', '人[ひと]の気配[けはい]がする。|好像有動靜。'), '2'),
    ]);
    const exs = examplesOf(id(ja('気配[けはい]', '動靜'), 'x'), 'ja', corpus);
    expect(exs.map((e) => e.t)).toEqual(['好像有動靜。']);
  });

  it('日文動詞、形容詞去掉活用語尾再比對', () => {
    const m = matcherOf(id(ja('戸惑[とまど]う', '困惑'), 'x'), 'ja')!;
    const [e] = buildCorpus('ja', [id(ja('c', 'c', '急[きゅう]に聞[き]かれて戸惑[とまど]った。|突然被問很困惑。'), '3')]);
    expect(m(e)).toBe(true);
    expect(matcherOf(id(ja('する', '做'), 'y'), 'ja')).toBeNull();
  });

  it('英文容許字尾變化；韓文比對語幹', () => {
    const corpus = buildCorpus('en', [id(en('x', 'n.', 'x', 'We arranged a meeting.|我們安排了會議。'), '1')]);
    expect(examplesOf(id(en('arrange', 'v.', '安排'), 'a'), 'en', corpus)).toHaveLength(1);
    const kc = buildCorpus('ko', [id(ko('x', 'x', 'x', '매일 공부해요.|每天讀書。'), '1')]);
    expect(examplesOf(id(ko('공부하다', 'gongbuhada', '讀書'), 'k'), 'ko', kc)).toHaveLength(1);
  });

  it('拼法一樣或包在別的字裡、意思不同的句子不拿來當例句', () => {
    /** 這個字的例句裡會不會出現這一句 */
    const uses = (lang: 'en' | 'ja' | 'ko', w: VocabItem, line: string) => {
      const ex = lang === 'en' ? en('x', 'n.', 'x', line) : lang === 'ja' ? ja('x', 'x', line) : ko('x', 'x', 'x', line);
      return examplesOf(id(w, 'w'), lang, buildCorpus(lang, [id(ex, '1')])).length === 1;
    };
    const e = (w: string, m: string, line: string, pos = 'v.') => uses('en', en(w, pos, m), line);
    expect(e('ban', '禁止', 'A local band will play tonight.|今晚有禁止拍照的樂團表演。')).toBe(false);
    expect(e('past', '過去', 'Paste it here.|把過去的內容貼在這裡。', 'n.')).toBe(false);
    expect(e('last', '持續', 'Where did you last see it?|你最後在哪裡看到它？')).toBe(false);
    expect(e('stop', '停止', 'The rain stopped.|雨停了。')).toBe(true);
    expect(e('big', '大的', 'I need a bigger bag.|我需要更大的包包。', 'adj.')).toBe(true);
    expect(e('at', '在', 'We met at noon.|我們在中午見面。', 'prep.')).toBe(true);

    const j = (w: string, m: string, line: string) => uses('ja', ja(w, m), line);
    expect(j('いかが', '如何', '夏[なつ]はすいかがよく売[う]れます。|夏天西瓜賣得如何。')).toBe(false);
    expect(j('リスト', '清單', '彼女[かのじょ]はジャーナリストだ。|她是列清單的記者。')).toBe(false);
    expect(j('写[うつ]る', '拍進', '写真[しゃしん]を写[うつ]しました。|拍了照片。')).toBe(false);
    expect(j('写[うつ]る', '拍進', '私[わたし]も写[うつ]っている。|我也拍進去了。')).toBe(true);
    expect(j('開[あ]く', '開', 'ドアを開[あ]けました。|開了門。')).toBe(false);
    expect(j('消[け]す', '關掉；擦掉', '消[け]しゴムを忘[わす]れた。|忘了帶橡皮擦。')).toBe(false);
    expect(j('消[け]す', '關掉；擦掉', '電気[でんき]を消[け]した。|把燈關掉了。')).toBe(true);
    expect(j('読[よ]み', '讀音', '本[ほん]を読[よ]みました。|讀了書。')).toBe(false);
    expect(j('太[ふと]る', '變胖', '線[せん]の太[ふと]さを変[か]える。|改變線條的粗細。')).toBe(false);
    expect(j('食[た]べる', '吃', 'もう食[た]べた。|已經吃了。')).toBe(true);
    // 自動詞、他動詞是兩個字
    expect(j('減[へ]る', '減少', 'ごみを減[へ]らそう。|減少垃圾吧。')).toBe(false);
    expect(j('減[へ]る', '減少', '人口[じんこう]が減[へ]っている。|人口正在減少。')).toBe(true);
    expect(j('減[へ]る', '減少', 'なかなか減[へ]らない。|一直沒有減少。')).toBe(true);
    expect(j('動[うご]く', '動', '手[て]を動[うご]かしてください。|請動一動手。')).toBe(false);
    expect(j('浮[う]く', '漂浮', '氷山[ひょうざん]が浮[う]かんでいる。|冰山漂浮著。')).toBe(false);
    expect(j('積[つ]む', '堆積', '雪[ゆき]が積[つ]もった。|雪堆積起來了。')).toBe(false);
    expect(j('向[む]く', '面向', '川[かわ]の向[む]こうに家[いえ]がある。|面向河的對岸有房子。')).toBe(false);
    expect(j('行[い]く', '去', '一緒[いっしょ]に行[い]こう。|一起去吧。')).toBe(true);
    // 複合動詞是另一個字
    expect(j('付[つ]ける', '開（燈）', '九時[くじ]から受[う]け付[つ]けます。|九點開始受理。')).toBe(false);
    expect(j('付[つ]ける', '開（燈）', '電気[でんき]を付[つ]けます。|開燈。')).toBe(true);
    expect(j('動[うご]く', '動', '少[すこ]し動[うご]いた。|稍微動了一下。')).toBe(true);
    // 名詞和長得一樣的動詞、形容詞、副詞
    expect(j('思[おも]い', '心情', '思[おも]いっきり遊[あそ]んだ。|盡情地玩。')).toBe(false);
    expect(j('集[あつ]まり', '集會', 'ここにお集[あつ]まりください。|請在這裡集合。')).toBe(false);
    expect(j('赤[あか]', '紅色', '赤[あか]いりんごです。|是紅色的蘋果。')).toBe(false);
    expect(j('赤[あか]', '紅色', '信号[しんごう]が赤[あか]になった。|紅綠燈變成紅色了。')).toBe(true);
    expect(j('登山[とざん]', '登山', '「登山[とざん]」は漢語[かんご]だ。|「登山」是漢語詞。')).toBe(false);
    expect(j('面[めん]する', '面向', '面[めん]をつけて演[えん]じる。|戴著面具演出。')).toBe(false);
    expect(j('言[い]い訳[わけ]する', '找藉口', '言[い]い訳[わけ]は聞[き]きたくない。|不想聽藉口。')).toBe(true);

    const k = (w: string, m: string, line: string) => uses('ko', ko(w, 'x', m), line);
    expect(k('기침', '咳嗽', '경기침체가 계속돼요.|景氣低迷，咳嗽不停。')).toBe(false);
    expect(k('사과', '蘋果', '친구에게 사과했어요.|向朋友道歉了。')).toBe(false);
    expect(k('바라다', '希望', '창밖을 바라봤어요.|望著窗外。')).toBe(false);
    expect(k('나르다', '搬運', '나라의 운명이 걸렸어요.|關係到國家的命運。')).toBe(false);
    expect(k('뒤지다', '翻找', '고기를 뒤집으세요.|請把肉翻面。')).toBe(false);
    expect(k('다니다', '上（學、班）', '다녀오세요!|路上小心！')).toBe(false);
    expect(k('마시다', '喝', '물을 마셔요.|喝水。')).toBe(true);
    expect(k('어렵다', '困難', '시험이 어려웠어요.|考試很困難。')).toBe(true);
    expect(k('만들다', '製作', '빵을 만드는 사람이에요.|是製作麵包的人。')).toBe(true);
    expect(k('시장', '市場', '시장에서 샀어요.|在市場買的。')).toBe(true);
  });

  it('韓文：句子裡的詞是課程裡另一個更長的字，就不算短的那個字', () => {
    /** others 是課程裡的其他字 */
    const uses = (w: string, m: string, line: string, ...others: string[]) =>
      examplesOf(id(ko(w, 'x', m), 'w'), 'ko', buildCorpus('ko', [id(ko('x', 'x', 'x', line), '1'), ...others.map((o, n) => id(ko(o, 'x', 'x'), `o${n}`))])).length === 1;
    expect(uses('이모', '阿姨', '이모부가 태워 주셨어요.|姨丈開車送我。', '이모부')).toBe(false);
    expect(uses('코스', '路線', '길가에 코스모스가 피었어요.|路邊開著波斯菊。', '코스모스')).toBe(false);
    expect(uses('도서', '圖書', '도서관은 조용해요.|圖書館很安靜。', '도서관')).toBe(false);
    expect(uses('마치', '好像', '일을 마치고 푹 쉬었어요.|做完工作後好好休息，像重生一樣好。', '마치다')).toBe(false);
    expect(uses('살아나다', '活過來', '경쟁에서 살아남았어요.|在競爭中存活下來。', '살아남다')).toBe(false);
    // 同一個字的活用、加助詞
    expect(uses('사랑하다', '愛', '나도 사랑해.|我也愛你。', '사랑해')).toBe(true);
    expect(uses('덕분', '託福', '덕분에 즐거웠어요.|託你的福很開心。', '덕분에')).toBe(true);
    expect(uses('마치다', '結束', '일을 마치고 쉬었어요.|結束工作後休息了。', '마치')).toBe(true);
    expect(uses('감사하다', '感謝', '정말 감사합니다.|非常感謝。', '감사합니다')).toBe(true);
    expect(uses('여기', '這裡', '여기서 사진을 찍어요.|在這裡拍照吧。', '여기다')).toBe(true);
  });

  it('自己的例句排第一，最多三句', () => {
    const w = id(ja('会議[かいぎ]', '會議', '会議[かいぎ]が始[はじ]まる。|會議開始。', { more: ['会議[かいぎ]に出[で]る。|出席會議。'] }), 'w');
    const corpus = buildCorpus('ja', [
      id(ja('a', 'a', '会議[かいぎ]は三時[さんじ]からです。|會議三點開始。'), '1'),
      id(ja('b', 'b', '会議[かいぎ]室[しつ]はどこですか。|會議室在哪裡？'), '2'),
    ]);
    const exs = examplesOf(w, 'ja', corpus);
    expect(exs).toHaveLength(3);
    expect(exs[0].t).toBe('會議開始。');
    expect(exs[1].t).toBe('出席會議。');
  });
});

describe('課程裡的例句數量', () => {
  it('大部分日文單字都有兩句以上的例句可以輪流顯示', () => {
    for (const c of COURSE_LIST) {
      const corpus = corpusOfCourse(c);
      const words = c.stages.flatMap((s) => s.units.flatMap((u) => u.items)).filter((i): i is VocabItem => isVocab(i) && i.kind === 'word');
      // 有用到這個字的句子一定含有它開頭的字（英文是開頭三個字母）：先依開頭分好，不用每個字都掃過整個課程的句子
      const headsOf = (key: string) => (c.id === 'en' ? (key.match(/ \S{3}/g) ?? []) : Array.from(key));
      const byHead = new Map<string, CorpusEntry[]>();
      for (const e of corpus)
        for (const h of new Set(headsOf(e.key))) {
          const list = byHead.get(h);
          if (list) list.push(e);
          else byHead.set(h, [e]);
        }
      const headOf = (w: VocabItem) => (c.id === 'en' ? ` ${w.w.toLowerCase().slice(0, 3)}` : Array.from(w.furi ?? w.w)[0]);
      const near = (w: VocabItem) => byHead.get(headOf(w)) ?? [];
      const counts = words.map((w) => examplesOf(w, c.id, near(w)).length);
      // 抽幾十個字確認縮小範圍後的結果和掃過全部句子一樣
      for (let i = 0; i < words.length; i += 97) expect(counts[i], words[i].w).toBe(examplesOf(words[i], c.id, corpus).length);
      const two = counts.filter((n) => n >= 2).length / counts.length;
      const three = counts.filter((n) => n >= 3).length / counts.length;
      console.log(`${c.id}: ${words.length} 個單字，兩句以上 ${(two * 100).toFixed(0)}%，三句 ${(three * 100).toFixed(0)}%`);
      if (c.id === 'ja') expect(two).toBeGreaterThan(0.3);
    }
  }, 30_000);
});
