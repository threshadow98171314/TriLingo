// 真人聽寫：批改（英文以字、韓文以音節、日文漢字或讀音都算）
import { describe, expect, it } from 'vitest';
import { checkDictation, dictVerdict, enTokens } from '../src/engine/dictation';

const ok = (lang: 'en' | 'ja' | 'ko', ref: string, input: string) => checkDictation(lang, ref, input);
const missed = (r: ReturnType<typeof checkDictation>) => r.ref.filter((p) => !p.ok).map((p) => p.s);
const wrong = (r: ReturnType<typeof checkDictation>) => r.got.filter((p) => !p.ok).map((p) => p.s);

describe('英文聽寫', () => {
  it('不分大小寫、忽略標點，縮寫展開後比較', () => {
    expect(enTokens("I'll")).toEqual(['i', 'will']);
    expect(enTokens("won't")).toEqual(['will', 'not']);
    expect(enTokens('cannot')).toEqual(['can', 'not']);
    expect(enTokens("morning's")).toEqual(["morning's"]);
    expect(ok('en', "I'll check my schedule.", 'i will check my schedule').perfect).toBe(true);
    expect(ok('en', "What's the next station?", 'What is the next station?').perfect).toBe(true);
    expect(ok('en', "I can't go.", 'I cannot go').perfect).toBe(true);
    expect(ok('en', 'Did you receive my email?', 'did you receive my e-mail').perfect).toBe(true);
  });

  it('數字寫成阿拉伯數字也算對；連字號和空格一樣', () => {
    expect(ok('en', 'This shop closes at nine.', 'This shop closes at 9.').perfect).toBe(true);
    expect(ok('en', 'How much is a one-way ticket?', 'How much is a one way ticket').perfect).toBe(true);
  });

  it('聽漏、聽錯的字會標出來，分數介於 0 和 1', () => {
    const r = ok('en', 'The train was late because of an accident.', 'The train was late because an accident');
    expect(r.perfect).toBe(false);
    expect(missed(r)).toEqual(['of']);
    expect(r.score).toBeGreaterThan(0.8);
    expect(r.score).toBeLessThan(1);
    const w = ok('en', 'I missed the deadline.', 'I mist the deadline');
    expect(missed(w)).toEqual(['missed']);
    expect(wrong(w)).toEqual(['mist']);
  });

  it('沒打字是 0 分', () => {
    const r = ok('en', 'The train is late.', '   ');
    expect(r.score).toBe(0);
    expect(r.got).toEqual([]);
    expect(dictVerdict(r).icon).toBe('👂');
  });
});

describe('韓文聽寫', () => {
  it('忽略空格和標點', () => {
    expect(ok('ko', '안녕하세요 반갑습니다', '안녕하세요반갑습니다.').perfect).toBe(true);
    expect(ok('ko', '결혼도 굉장히 어렵습니다', '결혼도  굉장히 어렵습니다').perfect).toBe(true);
  });

  it('打錯的音節會標出來', () => {
    const r = ok('ko', '제 이름은 구삼옥입니다', '제 이름은 구사목입니다');
    expect(r.perfect).toBe(false);
    expect(missed(r)).toEqual(['삼', '옥']);
    expect(wrong(r)).toEqual(['사', '목']);
    expect(r.score).toBeGreaterThan(0.7);
  });
});

describe('日文聽寫', () => {
  const ref = '今日[きょう]は暑[あつ]いですね。';

  it('漢字、平假名、片假名、混著打都算對', () => {
    for (const s of ['今日は暑いですね。', 'きょうはあついですね', 'キョウハアツイデスネ', '今日はあついですね', 'きょうは暑いですね！']) {
      expect(ok('ja', ref, s).perfect, s).toBe(true);
    }
  });

  it('漏掉的假名、打錯的漢字會標出來', () => {
    const a = ok('ja', ref, 'きょうあついですね');
    expect(a.perfect).toBe(false);
    expect(missed(a)).toEqual(['は']);
    const b = ok('ja', ref, '京は暑いですね');
    expect(missed(b)).toEqual(['今日']);
    expect(wrong(b)).toEqual(['京']);
    expect(b.score).toBeGreaterThan(0.5);
  });

  it('漢字的讀音打錯一個假名，只扣那一段', () => {
    const r = ok('ja', '電話番号[でんわばんごう]を教[おし]えてください。', 'でんわばんこうをおしえてください');
    expect(missed(r)).toEqual(['電話番号']);
    expect(r.score).toBeGreaterThan(0.9);
  });

  it('有兩種讀法的字（明日[あした/あす]）兩種都算對', () => {
    const ref2 = '明日[あした/あす]は晴[は]れです。';
    expect(ok('ja', ref2, 'あしたははれです').perfect).toBe(true);
    expect(ok('ja', ref2, 'あすははれです').perfect).toBe(true);
    expect(ok('ja', ref2, '明日は晴れです').perfect).toBe(true);
  });
});

describe('錯在哪裡（只說明，不影響分數）', () => {
  /** 第一則說明的開頭（冒號前） */
  const heads = (r: ReturnType<typeof checkDictation>) => r.notes.map((n) => n.split('：')[0]);
  const near = (ps: ReturnType<typeof checkDictation>['ref']) => ps.filter((p) => p.near).map((p) => p.s);

  it('英文：字尾、縮寫、同音字、拼字、弱讀', () => {
    const a = ok('en', 'I worked there for three years.', 'I work there for three year');
    expect(heads(a)).toEqual(['注意字尾']);
    expect(a.notes[0]).toContain('原文是 worked，你打成 work');
    expect(near(a.ref)).toEqual(['worked', 'years.']);
    expect(near(a.got)).toEqual(['work', 'year']);
    expect(heads(ok('en', 'We stopped at the shop.', 'We stop at the shop'))).toEqual(['注意字尾']);
    expect(heads(ok('en', "I don't think it's going to rain.", 'I dont think its going rain'))).toEqual(['縮寫要打撇號', '漏掉了「to」']);
    expect(heads(ok('en', 'It was its own idea.', "It was it's own idea"))).toEqual(['這裡不是縮寫，不用撇號']);
    expect(ok('en', "I'll call you when I get home.", 'I call you when I get home').notes[0]).toContain('漏掉了縮寫：原文是 I\'ll，你打成 I');
    expect(heads(ok('en', "They're my friends.", 'Their my friends'))).toEqual(['同音字']);
    expect(heads(ok('en', 'Did you receive my email?', 'did you recieve my email'))).toEqual(['拼字差一點']);
  });

  it('英文：差很多、大半沒聽懂、全對時不亂說', () => {
    expect(ok('en', 'I missed the deadline.', 'I mist the deadline').notes).toEqual([]);
    expect(ok('en', 'Where is the station?', 'what time is it').notes).toEqual([]);
    expect(ok('en', 'Where is the station?', '').notes).toEqual([]);
    expect(ok('en', 'Where is the station?', 'where is the station').notes).toEqual([]);
  });

  it('日文：促音、撥音、長音、濁音、拗音、助詞', () => {
    const a = ok('ja', '切符[きっぷ]買[か]ってくるから、ちょっと荷物[にもつ]見[み]てて。', 'きぷかってくるから、ちょとにもつみてて');
    expect(heads(a)).toEqual(['少了促音「っ」']);
    expect(a.notes[0]).toContain('原文是 きっぷ（切符），你打成 きぷ');
    expect(near(a.ref)).toEqual(['切符', 'っ']);
    expect(heads(ok('ja', '今日[きょう]はいろいろとありがとうございました。', 'きょうわいろいろとありがとございました'))).toEqual(['助詞「は」唸起來像「わ」，但要寫成「は」。', '少了長音']);
    expect(ok('ja', 'コーヒーのおかわりを下[くだ]さい。', 'こうひいのおかわりをください').notes[0]).toContain('原文是 コーヒー，你打成 こうひい');
    expect(heads(ok('ja', '病院[びょういん]に行[い]きました。', 'びよういんにいきました'))).toEqual(['大字、小字']);
    expect(heads(ok('ja', '準備[じゅんび]できたら電話[でんわ]して。', 'しゅんびできたらでんわして'))).toEqual(['清音、濁音']);
    expect(heads(ok('ja', 'こんにちは。', 'こにちは'))).toEqual(['少了「ん」']);
    expect(heads(ok('ja', '先生[せんせい]に聞[き]きました。', 'せんせにききました'))).toEqual(['少了長音']);
    // 句首的「は」不是助詞
    expect(ok('ja', 'はい、そうです。', 'わい、そうです').notes).toEqual([]);
  });

  it('日文：打羅馬拼音一樣會說明', () => {
    expect(heads(ok('ja', '学校[がっこう]に行[い]きます。', 'gakou ni ikimasu'))).toEqual(['少了促音「っ」']);
  });

  it('韓文：照發音寫（連音、ㅎ、口蓋音化、激音化、流音化、鼻音化、硬音化）', () => {
    const cases: [string, string, string[]][] = [
      ['밥을 먹어요', '바블 머거요', ['連音']],
      ['있었어요', '이써써요', ['連音']],
      ['제 이름은 구삼옥입니다', '제 이름은 구사목입니다', ['連音']],
      ['좋아요', '조아요', ['ㅎ 不發音']],
      ['같이 가요', '가치 가요', ['口蓋音化']],
      ['생일 축하해요', '생일 추카해요', ['激音化']],
      ['연락 주세요', '열락 주세요', ['流音化']],
      ['감사합니다', '감사함니다', ['鼻音化']],
      ['학교에 가요', '학꾜에 가요', ['硬音化']],
      ['내일 갈게요', '내일 갈께요', ['硬音化']],
      ['좋습니다', '조씀니다', ['ㅎ 不發音', '鼻音化']],
    ];
    for (const [ref, input, want] of cases) expect(heads(ok('ko', ref, input)), input).toEqual(want);
    const r = ok('ko', '밥을 먹어요', '바블 머거요');
    expect(r.notes[0]).toContain('原文是 밥을，你打成 바블');
    expect(near(r.ref)).toEqual(['밥', '을', '먹', '어']);
  });

  it('韓文：收尾音、母音、子音', () => {
    expect(ok('ko', '꽃을 샀어요', '꼳을 샀어요').notes[0]).toContain('收尾的 ㅊ 和 ㄷ 都唸成 [ㄷ]');
    expect(heads(ok('ko', '어디 가요', '오디 가요'))).toEqual(['母音']);
    expect(ok('ko', '정말 고마워요', '정말 꼬마워요').notes[0]).toContain('平音、激音（送氣）、硬音');
    expect(ok('ko', '안녕하세요', '감사합니다').notes).toEqual([]);
  });

  it('說明最多三則，同一種只說一次', () => {
    const r = ok('en', 'She worked and played and studied.', 'she work and play and study');
    expect(r.notes).toHaveLength(1);
    const many = ok('ko', '밥을 먹고 학교에 갔어요 정말 좋아요', '바블 먹고 학꾜에 가써요 정말 조아요');
    expect(many.notes.length).toBeLessThanOrEqual(3);
  });
});
