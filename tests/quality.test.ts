// 題庫品質：把人工檢查時抓到的錯誤類型寫成規則，之後新增、修改題目時自動擋下來。
import { describe, expect, it } from 'vitest';
import { COURSE_LIST } from '../src/content/all';
import type { Course, Example, Item, LangId } from '../src/core/types';
import { isVocab } from '../src/engine/exercises';
import { koRomanOk } from './koRoman';

const items = (c: Course): Item[] => c.stages.flatMap((s) => s.units.flatMap((u) => u.items));
const byLang = (id: LangId) => COURSE_LIST.find((c) => c.id === id)!;

interface Line {
  at: string;
  s: string;
}

/** 課程裡所有中文欄位：意思、說明、翻譯、解析、觀念文章 */
function zhLines(c: Course): Line[] {
  const out: Line[] = [];
  const add = (at: string, s?: string) => {
    if (s) out.push({ at, s });
  };
  const exs = (at: string, list?: (Example | undefined)[]) => (list ?? []).forEach((e) => add(at, e?.t));
  for (const st of c.stages) {
    add(st.id, st.description);
    for (const u of st.units) {
      add(u.id, `${u.title}　${u.subtitle ?? ''}`);
      for (const it of u.items) {
        if (isVocab(it)) {
          add(it.id, it.m);
          add(it.id, it.note);
          exs(it.id, [it.ex, ...(it.more ?? [])]);
        } else {
          add(it.id, it.t);
          add(it.id, it.kind === 'sentence' ? it.note : it.explain);
        }
      }
      for (const l of u.lessons)
        for (const n of l.notes ?? []) {
          add(l.id, n.title);
          n.body.forEach((b) => add(l.id, b));
          exs(l.id, n.examples);
        }
    }
  }
  for (const m of c.mocks)
    for (const sec of m.sections)
      for (const g of sec.groups) {
        add(g.id, g.zh);
        for (const q of g.qs) {
          add(q.id, q.t);
          add(q.id, q.explain);
        }
      }
  for (const k of c.concepts) {
    add(k.id, k.summary);
    for (const s of k.sections) {
      s.body.forEach((b) => add(k.id, b));
      add(k.id, s.tip);
      exs(k.id, s.examples);
      s.table?.flat().forEach((x) => add(k.id, x));
    }
    for (const q of k.quiz) {
      add(q.id, q.t);
      add(q.id, q.explain);
    }
  }
  return out;
}

const ZH = COURSE_LIST.map((c) => [c.id, zhLines(c)] as const);

describe('例句', () => {
  const norm = (s: string) => s.replace(/[\s。．.!！?？、,，~～…]/g, '').toLowerCase();

  it('同一個字底下沒有重複的例句', () => {
    const bad: string[] = [];
    for (const c of COURSE_LIST)
      for (const it of items(c)) {
        if (!isVocab(it)) continue;
        const all = [it.ex, ...(it.more ?? [])].filter((e): e is Example => !!e).map((e) => norm(e.s));
        if (new Set(all).size !== all.length) bad.push(it.id);
      }
    expect(bad).toEqual([]);
  });

  it('補充例句不會掛到同形異義的字（열「十」和「發燒」）', () => {
    // 補充例句用「原文」對應單字：同樣寫法、意思完全不同的字共用同一批例句時，一定有一邊是錯的。
    // 這種字的例句改寫在單字自己身上（ko() 的 more 選項），不要放進 *-more.ts。
    const senses = (m: string) =>
      m
        .replace(/（[^）]*）/g, '')
        .split(/[；、，／/]/)
        .map((x) => x.trim())
        .filter(Boolean);
    const near = (a: string, b: string) => senses(a).some((x) => senses(b).some((y) => x.includes(y) || y.includes(x)));
    const bad: string[] = [];
    for (const c of COURSE_LIST) {
      const by = new Map<string, { id: string; m: string; more: Set<string> }[]>();
      for (const it of items(c)) {
        if (!isVocab(it)) continue;
        const k = it.furi ?? it.w;
        by.set(k, [...(by.get(k) ?? []), { id: it.id, m: it.m, more: new Set((it.more ?? []).map((e) => e.s)) }]);
      }
      for (const list of by.values())
        list.forEach((a, i) =>
          list.slice(i + 1).forEach((b) => {
            if (!near(a.m, b.m) && [...a.more].some((s) => b.more.has(s))) bad.push(`${a.id}「${a.m}」／${b.id}「${b.m}」`);
          }),
        );
    }
    expect(bad).toEqual([]);
  });
});

describe('說明與解析', () => {
  it('不用編號指選項：選項每次都會洗牌，編號對不起來', () => {
    const bad: string[] = [];
    for (const [, lines] of ZH) for (const l of lines) if (/選項\s*(?:[0-9０-９A-Da-d①-④]|[一二三四](?!個))|第\s*[0-9一二三四]\s*個選項/.test(l.s)) bad.push(`${l.at}：${l.s}`);
    expect(bad).toEqual([]);
  });

  it('沒有簡體字，也沒有常見的非台灣用語', () => {
    // 只列「日文漢字裡沒有」的簡體字，免得誤抓說明裡引用的日文
    const SIMPLIFIED = /[这们说时见觉长开关门问间车东马鸟鱼龙风飞语读书请谢让认识谁难题电话钱银铁错镜发现给红绿纸线经继续练习级纪约细组织终结统绩维综编网买卖贵员资货价优华单卫厂历压县叶听启员园围圆坏块场声处备够头夹奖妇实审对导将尔层岁师带帮库应废张弹强录总恼惊愿态战户护报担择损换据摆断无术机杀杂权条杨极构枪柜树标样桥检楼欢残毕气汉汤沟测济浅浓润涂渐湿温满灭灯灵炼烂热爱爷牵独猫环瑶画疗痒皱盐监盖盘矿码确础种积称稳穷窃竞笔简粮紧纯纲纳纵纷纹纽绍绑绕绘络绝维绪绳绵综绿缓缘缝缩缴罗罚职联聪肤肠肾肿胀胜胶脏脑脚脱脸腊舰艰节苏苹范荐荣药莲获营萧虑虽虾蚀补衬袭装规视览触订计讨训议记讲许论设访证评识诉词译试诗诚详误课调谅谈谋谜谱贝负财责败账货质贩贪贫购贯贴贵贸费贺贼赏赔赖赚赛赠赢赵趋跃踪轨转轮软轻载较辅辆辉输辞边达迁过运还进远违连迟适选递逻遗邮邻郑酱释钟钢钥销锁锅锈键锻闭闯闲闻阅队阳阴阵阶际陆陈险随隐雾静韩页顶顺须顾顿预领频颗额风饭饮饱饰饼馆驱驶驾骂验骑骗鲜鸡鸭鸿鹅]/;
    // 引用中國用法的地方（「不是 XX」）不在這裡：目前課程裡沒有這種寫法
    const TERMS = ['文件夾', '招聘', '應聘', '早上好', '晚上好', '視頻', '軟件', '硬件', '信息', '網絡', '屏幕', '默認', '出租車', '公交車', '西紅柿', '菠蘿', '冰激凌', '激光', '鼠標', '服務器', '用戶名', '博客', '短信', '創可貼', '方便麵', '衛生間', '立交橋', '人行橫道', '盒飯', '酸奶', '三文魚', '金槍魚', '意大利', '新西蘭', '悉尼', '導彈', '二維碼', '充電寶', '光盤', '筆記本電腦', '圓珠筆', '復印', '周末', '周一', '周二', '周三', '周四', '周五', '周六', '周日', '保質期', '互聯網', '厘米', '輸液', '反饋', '普通話', '立馬'];
    const bad: string[] = [];
    for (const [lang, lines] of ZH)
      for (const l of lines) {
        // 去掉引用的外文（日文的「」、讀音標註）再查
        const s = l.s.replace(/「[^」]*」/g, '').replace(/菠蘿麵包/g, ''); // 水果叫鳳梨，麵包在台灣就叫菠蘿麵包
        const t = TERMS.find((x) => s.includes(x));
        if (t) bad.push(`${l.at}：${t}（${l.s.slice(0, 40)}）`);
        if (lang !== 'ja' && SIMPLIFIED.test(l.s)) bad.push(`${l.at}：簡體字（${l.s.slice(0, 40)}）`);
      }
    expect(bad).toEqual([]);
  });

  it('同一個字的寫法前後一致，不會一下寫「秘密」、一下寫「祕密」', () => {
    // 前面是不用的寫法，後面是課程統一的寫法（兩種都不算錯，混著用才會讓人以為是不同的字）
    const ONE =
      '祕/秘 汙/污 佔/占 佈/布 兇/凶 妳/你 部份/部分 身份/身分 姐姐/姊姊 抽煙/抽菸 香煙/香菸 企畫/企劃 計劃/計畫 儘量/盡量 儘快/盡快 儘早/盡早 盡管/儘管 雇用/僱用 鑒於/鑑於 品嘗/品嚐 注冊/註冊 渡假/度假 飯團/飯糰 胡蘿蔔/紅蘿蔔 瞭解/了解 其它/其他 贊嘆/讚嘆 稱贊/稱讚 讚助/贊助 抽像/抽象'
        .split(' ')
        .map((p) => p.split('/'));
    const bad: string[] = [];
    for (const [, lines] of ZH)
      for (const l of lines) {
        // 引用的外文、韓文漢字詞的漢字（漢字詞：計劃）照原本的寫法
        const s = l.s.replace(/「[^」]*」/g, '').replace(/漢字詞?：[^。；]*/g, '');
        for (const [no, yes] of ONE) if (s.includes(no)) bad.push(`${l.at}：${no} → ${yes}（${l.s.slice(0, 40)}）`);
      }
    expect(bad).toEqual([]);
  });
});

describe('讀音', () => {
  it('英文：動詞和名詞（形容詞）唸法不同的字，兩種詞性一起教時要寫出差別', () => {
    // 重音不同（REcord／reCORD）、-ate 的唸法不同（estimate）
    const H = new Set(
      (
        'abstract compound conduct conflict console contest contract contrast convert convict decrease digest discount escort export extract import increase insert insult object overhaul overlap ' +
        'permit present produce progress project protest rebel rebound record refund reject subject suspect torment transplant ' +
        'advocate affiliate aggregate alternate animate approximate articulate associate certificate coordinate delegate deliberate desolate duplicate elaborate estimate graduate moderate predicate separate subordinate'
      ).split(' '),
    );
    const both = items(byLang('en')).filter((i) => isVocab(i) && H.has(i.w) && /v\./.test(i.pos ?? '') && /(^|\/)(n|adj)\./.test(i.pos ?? ''));
    expect(both.length).toBeGreaterThan(20);
    expect(both.filter((i) => isVocab(i) && !/重音|-ate/.test(i.note ?? '')).map((i) => i.id)).toEqual([]);
  });

  it('日文：標註的讀音不會比漢字還短（中文黏在漢字前面時會這樣）', () => {
    // 連續的漢字全部對應到同一個中括號：說明文字寫「用漢字[かんじ]」會變成「用漢字」唸「かんじ」，要寫成 用「漢字[かんじ]」
    const RE = /([㐀-鿿々]+)\[([^\]]+)\]/g;
    const bad = new Set<string>();
    const text = JSON.stringify(byLang('ja'));
    for (const m of text.matchAll(RE)) {
      for (const r of m[2].split(/[/／]/)) if (/^[ぁ-ゖァ-ヺー]+$/.test(r) && r.replace(/[ゃゅょャュョ]/g, '').length < [...m[1]].length) bad.add(m[0]);
    }
    expect([...bad]).toEqual([]);
  });

  it('韓文：羅馬拼音符合發音規則', () => {
    // 複合詞的緊音化、ㄴ 添加、外來語：規則推不出來，逐一確認過的例外
    const OK = new Map([
      ['맛없다', 'madeopda'],
      ['담요', 'damnyo'],
      ['알약', 'allyak'],
      ['치과', 'chikkwa'],
      ['안과', 'ankkwa'],
      ['내과', 'naekkwa'],
      ['피부과', 'pibukkwa'],
      ['소아과', 'soakkwa'],
      ['지하철역', 'jihacheollyeok'],
      ['물가', 'mulkka'],
      ['다운로드', 'daunrodeu'],
      ['업로드', 'eoprodeu'],
      ['발 없는 말이 천 리 간다', 'bal eomneun mari cheolli ganda'],
      ['개구리 올챙이 적 생각 못 한다', 'gaeguri olchaengi jeok saenggak mo tanda'],
      ['출산율', 'chulsannyul'],
      ['나뭇잎', 'namunnip'],
      ['첫인상', 'cheodinsang'],
      ['낯익다', 'nannikda'],
      ['그림엽서', 'geurimnyeopseo'],
      ['느닷없이', 'neudadeopsi'],
      ['값어치', 'gabeochi'],
      ['집안일', 'jibannil'],
      ['웬일', 'wennil'],
      ['별일', 'byeollil'],
      ['볼일', 'bollil'],
      ['식용유', 'sigyongnyu'],
      ['휘발유', 'hwiballyu'],
      ['생활용품', 'saenghwallyongpum'],
      ['두통약', 'dutongnyak'],
      ['꽃잎', 'kkonnip'],
      ['단풍잎', 'danpungnip'],
      ['한여름', 'hannyeoreum'],
      ['올여름', 'ollyeoreum'],
      ['수학여행', 'suhangnyeohaeng'],
      ['연말연시', 'yeonmallyeonsi'],
      ['옛날이야기', 'yennalliyagi'],
      ['외과', 'oekkwa'],
      ['정신과', 'jeongsinkkwa'],
      ['산부인과', 'sanbuinkkwa'],
      ['이비인후과', 'ibiinhukkwa'],
      ['싫증', 'siljeung'],
      ['끝없이', 'kkeudeopsi'],
      ['웃어른', 'udeoreun'],
    ]);
    const bad: string[] = [];
    for (const it of items(byLang('ko'))) {
      if (!isVocab(it) || it.kind === 'char' || !it.rm) continue;
      if (OK.get(it.w) === it.rm || koRomanOk(it.w, it.rm)) continue;
      bad.push(`${it.id}：${it.w} → ${it.rm}`);
    }
    expect(bad).toEqual([]);
  });
});
