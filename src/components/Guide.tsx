// 新手引導：第一次使用的導覽、各頁面第一次打開的說明卡、題型第一次出現時的小提示。
// 看過的會記在存檔（save.guide），跟著雲端同步，換裝置不會重複跳出。
import { useState, type CSSProperties, type ReactNode } from 'react';
import { META_LIST } from '../content';
import { SECTIONS } from '../core/nav';
import { markGuide, useSave } from '../core/store';
import { cx } from '../core/util';
import type { Exercise } from '../engine/exercises';
import { nav } from '../router';
import { LangBadge, Modal } from './ui';

/** 某頁面第一次打開時的說明卡；按「知道了」就不再出現 */
export function GuideTip({ id, icon = '💡', title, children }: { id: string; icon?: string; title: string; children: ReactNode }) {
  const seen = !!useSave().guide[id];
  if (seen) return null;
  return (
    <aside className="guide-tip card" role="note">
      <span className="guide-icon" aria-hidden>
        {icon}
      </span>
      <div className="grow">
        <b>{title}</b>
        <div className="guide-body">{children}</div>
      </div>
      <button type="button" className="btn small" onClick={() => markGuide(id)}>
        知道了
      </button>
    </aside>
  );
}

// ───────── 第一次使用的導覽 ─────────

const SLIDES = [
  {
    icon: '👋',
    title: '歡迎來到三語道場',
    text: '英文、日文、韓文，三種語言一起學。每種語言各自累積 XP、各自升段，從「鐵」一路升到最高的「聖哲」。',
  },
  {
    icon: '☀️',
    title: '每天從「今天」開始',
    text: '按「▶ 開始今天的學習」：先複習快要忘記的字，再上下一堂新課，幾分鐘就完成。每天拿到「每日目標」的 XP 就能延續連勝 🔥。',
  },
  {
    icon: '📚',
    title: '跟著學習路線上課',
    text: '每堂課 3～5 分鐘：先看教學卡，再做練習。一個單元的課上完、通過「單元測驗」，就會解鎖下一個單元。已經會的內容可以直接考單元測驗跳級。',
  },
  {
    icon: '🧭',
    title: '下方的導覽列',
    text: '「學習」是路線和單字庫，「練功」有複習、小遊戲、錯題本和模擬考，「查詢」可以搜尋單字、看圖鑑和觀念講堂，「我的」放外觀、成就、商店和設定。上方的語言按鈕可以切換語言。',
  },
  {
    icon: '🎁',
    title: '任務、金幣與外觀',
    text: '完成每日任務領金幣，三個任務都領完還能開寶箱；金幣可以在商店換道具、可愛的外觀，或轉扭蛋收集貼紙。看不懂的地方，隨時可以按右上角的 ❓ 看使用說明。',
  },
];

export function WelcomeTour() {
  const s = useSave();
  const [i, setI] = useState(0);
  const fresh = Object.keys(s.items).length === 0;
  const last = i === SLIDES.length;
  const done = (to?: string) => {
    markGuide('welcome');
    // 新手導覽已經介紹過導覽列，不用再跳出「導覽列換新了」
    markGuide(NAV_INTRO);
    if (to) nav(to);
  };

  return (
    <Modal className="welcome" onClose={() => done()}>
      {!last ? (
        <div className="welcome-slide" key={i}>
          <div className="welcome-icon">{SLIDES[i].icon}</div>
          <h2>{SLIDES[i].title}</h2>
          <p>{SLIDES[i].text}</p>
        </div>
      ) : (
        <div className="welcome-slide" key="pick">
          <div className="welcome-icon">🚀</div>
          <h2>{fresh ? '想先從哪個語言開始？' : '準備好了！'}</h2>
          <p>{fresh ? '三種語言隨時都能切換，先挑一個最想學的。' : '新功能都在這裡了，繼續你的學習吧。'}</p>
          {fresh && (
            <div className="welcome-langs">
              {META_LIST.map((c) => (
                <button key={c.id} type="button" className="welcome-lang" style={{ '--lang': c.color } as CSSProperties} onClick={() => done(`/l/${c.id}`)}>
                  <LangBadge course={c} />
                  <b>{c.name}</b>
                  <small>{c.goal}</small>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="welcome-dots" aria-hidden>
        {[...SLIDES, null].map((_, k) => (
          <i key={k} className={cx(k === i && 'on')} />
        ))}
      </div>

      <div className="modal-actions">
        {i > 0 ? (
          <button type="button" className="btn" onClick={() => setI(i - 1)}>
            上一步
          </button>
        ) : (
          <button type="button" className="btn ghost" onClick={() => done()}>
            略過
          </button>
        )}
        {!last ? (
          <button type="button" className="btn primary" onClick={() => setI(i + 1)} autoFocus>
            下一步
          </button>
        ) : (
          <button type="button" className="btn primary" onClick={() => done(fresh ? undefined : '/')}>
            {fresh ? '先逛逛' : '開始'}
          </button>
        )}
      </div>
    </Modal>
  );
}

// ───────── 導覽列換新的說明（看過舊版的人才會看到一次） ─────────

/** 看過「導覽列換新了」的記號（存在 save.guide） */
export const NAV_INTRO = 'nav-v2';

export function NavIntro() {
  const done = () => markGuide(NAV_INTRO);
  return (
    <Modal className="welcome nav-intro" onClose={done}>
      <div className="welcome-slide">
        <div className="welcome-icon">🧭</div>
        <h2>導覽列換新了</h2>
        <p>常用的東西放得更近了。每天打開，先按「今天」頁的「▶ 開始今天的學習」：先複習、再上新課。</p>
      </div>
      <ul className="nav-intro-list">
        {SECTIONS.map((sec) => (
          <li key={sec.id}>
            <span className="nav-intro-icon" aria-hidden>
              {sec.icon || '👤'}
            </span>
            <span className="grow">
              <b>{sec.label}</b>
              <small>{sec.desc}</small>
            </span>
          </li>
        ))}
      </ul>
      <p className="muted nav-intro-lang">上方的語言按鈕可以切換語言，「學習」「練功」「查詢」都會跟著換。</p>
      <div className="modal-actions">
        <button type="button" className="btn primary" onClick={done} autoFocus>
          知道了
        </button>
      </div>
    </Modal>
  );
}

// ───────── 題型第一次出現的小提示 ─────────

/** 這一題屬於哪一種題型（每種題型只提示一次） */
export function exHintOf(ex: Exercise): { id: string; text: string } | null {
  switch (ex.t) {
    case 'teach':
      return { id: 'ex:teach', text: '新內容先看教學卡：按 🔊 聽發音，看懂了就按「繼續」。' };
    case 'note':
      return { id: 'ex:note', text: `${ex.tag ?? '文法重點'}：先看說明和例句，接下來的練習都會用到。` };
    case 'match':
      return { id: 'ex:match', text: '先點左邊、再點右邊，把對應的兩張配成一對。' };
    case 'type':
      return ex.prompt.lang === 'ko'
        ? { id: 'ex:type-ko', text: '用英文字母輸入這個韓文字的羅馬拼音，例如 가 → ga，按 Enter 送出。' }
        : { id: 'ex:type', text: '用英文字母輸入這個字的羅馬拼音，例如 か → ka，按 Enter 送出。' };
    case 'typeword':
      return ex.lang === 'ko'
        ? { id: 'ex:typeko', text: '用韓文鍵盤打出答案。打錯一次會告訴你差在哪裡，可以再試一次；不知道怎麼打就按「📖 怎麼打？」。' }
        : { id: 'ex:typeja', text: '用日文輸入法打出答案，假名或漢字都可以。打錯一次會告訴你差在哪裡（促音、長音…），可以再試一次。' };
    case 'tiles':
      return ex.mode === 'spell'
        ? { id: 'ex:spell', text: '依序點下方的字卡拼出答案；點上面已經放好的字卡可以拿回來。' }
        : { id: 'ex:build', text: '照中文的意思，把字卡排成正確的句子；排錯了點上面的字卡可以拿回來。' };
    case 'choice':
      if (ex.mode === 'w2r') return { id: 'ex:w2r', text: '漢字讀音題：選出正確的假名讀音。小心長音、促音（っ）、濁音的差別。' };
      if (ex.mode === 'cloze') return { id: 'ex:cloze', text: '選出最適合填進空格的答案，作答後會顯示解析。' };
      if (ex.photo)
        return ex.sayOpts
          ? { id: 'ex:photo', text: '多益 Part 1：先看照片，再聽 (A)～(D) 四個句子，選出最符合照片的描述。照片裡出現的東西常被拿來當陷阱，注意動作和狀態。' }
          : { id: 'ex:photo-read', text: '多益 Part 1：看照片，選出最符合的描述。照片裡出現的東西常被拿來當陷阱，注意動作和狀態。' };
      if (ex.mode === 'qa' && ex.reveal.item.kind === 'qa' && ex.reveal.item.ask)
        return ex.audio
          ? { id: 'ex:talk', text: '先看畫面上的問題，再聽對話或獨白找答案。男女用不同的聲音唸；🔊 重聽、🐢 慢速播放。' }
          : { id: 'ex:read', text: '閱讀題：先看最後的問題，再回到文章裡找關鍵字，不用每個字都看懂。' };
      if (ex.mode === 'qa') return { id: 'ex:qa', text: '聽問題（或看問題），選出最自然的回應。' };
      if (ex.audio) return { id: 'ex:listen', text: '聽力題：🔊 重聽、🐢 慢速播放。在不方便出聲的地方，可以按「現在不方便聽」改成看文字。' };
      return null;
  }
}

export function ExHint({ ex }: { ex: Exercise }) {
  const s = useSave();
  const h = exHintOf(ex);
  if (!h || s.guide[h.id]) return null;
  return (
    <p className="ex-hint">
      <span>💡 {h.text}</span>
      <button type="button" aria-label="不再顯示這個提示" onClick={() => markGuide(h.id)}>
        ✕
      </button>
    </p>
  );
}
