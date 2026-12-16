// 慶祝畫面：升段、晉級賽開放、連勝里程碑（全螢幕）與成就提示（右上角）。
import { useEffect } from 'react';
import { META } from '../content';
import { dismissModal, dismissToast, useCelebrations, type ModalEvent } from '../core/celebrate';
import { fx } from '../core/fx';
import { promoNeed, promoSize } from '../core/promo';
import { capStep, stepName, tierOfStep, TIERS } from '../core/ranks';
import { sfx } from '../core/sfx';
import { nav, promoPath } from '../router';
import { RankEmblem } from './RankEmblem';
import { Coin, Modal } from './ui';

function RankUp({ e }: { e: Extract<ModalEvent, { type: 'rank' }> }) {
  const course = META[e.lang];
  const tierUp = tierOfStep(e.to) > tierOfStep(e.from);
  const t = TIERS[tierOfStep(e.to)];
  return (
    <>
      <p className="eyebrow">{course.name}段位</p>
      <h1 className="rankup-title">{tierUp ? '晉升新段位！' : '升階！'}</h1>
      <div className="rankup-stage" style={{ color: t.c[0] }}>
        <div className="rankup-glow" />
        <RankEmblem step={e.to} size={176} className="rankup-emblem" />
      </div>
      <div className="rankup-names">
        <span>{stepName(e.from)}</span>
        <i>→</i>
        <b style={{ color: t.c[0] }}>{stepName(e.to)}</b>
      </div>
      <p className="rankup-reward">
        升段獎勵 <Coin n={`+${e.coins}`} />
      </p>
    </>
  );
}

/** XP 夠升上新段位了：晉級賽開放，可以現在挑戰或之後再打 */
function PromoReady({ e }: { e: Extract<ModalEvent, { type: 'promo' }> }) {
  const course = META[e.lang];
  const t = TIERS[e.tier];
  const n = promoSize(e.tier);
  return (
    <>
      <p className="eyebrow">{course.name}段位</p>
      <h1 className="rankup-title">晉級賽開放！</h1>
      <div className="rankup-stage promo-stage" style={{ color: t.c[0] }}>
        <div className="rankup-glow" />
        <RankEmblem step={e.tier * 3} size={150} className="rankup-emblem" />
        <span className="promo-swords" aria-hidden>
          ⚔️
        </span>
      </div>
      <div className="rankup-names">
        <span>{stepName(capStep(e.tier - 1))}</span>
        <i>→</i>
        <b style={{ color: t.c[0] }}>{t.name}</b>
      </div>
      <p className="muted promo-rule">
        {course.name} XP 夠升上「{t.name}」了。通過晉級賽（{n} 題，答對 {promoNeed(n)} 題）就能晉級；沒過也不會掉段，XP 照樣累積。
      </p>
    </>
  );
}

function StreakUp({ e }: { e: Extract<ModalEvent, { type: 'streak' }> }) {
  return (
    <>
      <p className="eyebrow">連勝里程碑</p>
      <div className="streak-big">🔥</div>
      <h1 className="rankup-title">連續學習 {e.count} 天！</h1>
      <p className="muted">每天一點點，累積起來就是別人追不上的距離。</p>
      <p className="rankup-reward">
        里程碑獎勵 <Coin n={`+${e.coins}`} />
      </p>
    </>
  );
}

export function CelebrationHost() {
  const { modals, toasts } = useCelebrations();
  const modal = modals[0];

  useEffect(() => {
    if (!modal) return;
    sfx.rankUp();
    if (modal.type === 'rank' && tierOfStep(modal.to) > tierOfStep(modal.from)) {
      // 晉升新段位：用該段位的顏色放煙火
      const c = TIERS[tierOfStep(modal.to)].c;
      fx.fireworks(6, [c[0], c[1], '#ffffff']);
      fx.flash('rgba(255,255,255,0.4)');
    } else if (modal.type === 'streak') {
      fx.rain('emoji', { glyphs: ['🔥'], count: 30 });
    } else if (modal.type === 'promo') {
      // 晉級賽開放：還沒升段，只閃一下段位的顏色
      fx.flash(`${TIERS[modal.tier].c[0]}55`);
    } else {
      fx.confetti(140);
    }
    // 徽章出場時在周圍爆出光點
    const t = setTimeout(() => fx.burstAt(document.querySelector('.rankup-emblem'), { count: 30, shapes: ['star', 'glow'], speed: 0.45 }), 650);
    return () => clearTimeout(t);
  }, [modal]);

  return (
    <>
      <div className="toasts" aria-live="polite">
        {toasts.map((t) => (
          <button key={t.id} type="button" className="toast" onClick={() => dismissToast(t.id)}>
            <span className="toast-icon">{t.icon}</span>
            <span>
              <b>{t.title}</b>
              {t.text && <small>{t.text}</small>}
            </span>
          </button>
        ))}
      </div>
      {modal && (
        <Modal className="rankup" onClose={dismissModal}>
          {modal.type === 'rank' ? <RankUp e={modal} /> : modal.type === 'promo' ? <PromoReady e={modal} /> : <StreakUp e={modal} />}
          {modal.type === 'promo' ? (
            <div className="promo-actions">
              <button type="button" className="btn wide" onClick={dismissModal}>
                等一下
              </button>
              <button
                type="button"
                className="btn primary wide"
                autoFocus
                onClick={() => {
                  dismissModal();
                  nav(promoPath(modal.lang, modal.tier));
                }}
              >
                ⚔️ 現在挑戰
              </button>
            </div>
          ) : (
            <button type="button" className="btn primary wide" autoFocus onClick={dismissModal}>
              太棒了
            </button>
          )}
        </Modal>
      )}
    </>
  );
}
