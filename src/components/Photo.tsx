// 多益 Part 1 的真實照片（CC0）。寬高照原始比例，載入前就先佔好位置，版面不會跳動。
// 點照片可以放大到整個畫面看細節；放大的畫面掛在 <body> 底下，不會被題目卡片的動畫、裁切影響。
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PHOTOS, photoSrc } from '../content/photos';
import { cx } from '../core/util';

export function Photo({ id, small, link }: { id: string; small?: boolean; /** 註明出處時附上原始照片的連結（作答中不放，免得誤點離開） */ link?: boolean }) {
  const [zoom, setZoom] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const p = PHOTOS[id];
  if (!p) return null;
  const credit = `${p.by}／${p.site}（CC0）`;
  const close = () => {
    setZoom(false);
    opener.current?.focus();
  };
  return (
    <figure className={cx('photo', small && 'small', p.h > p.w && 'tall')}>
      <button ref={opener} type="button" className="photo-zoom" aria-label={`放大照片：${p.alt}`} onClick={() => setZoom(true)}>
        <img src={photoSrc(id)} width={p.w} height={p.h} alt="" decoding="async" />
        <span className="photo-zoom-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6" />
          </svg>
        </span>
      </button>
      <figcaption>
        📷{' '}
        {link ? (
          <a href={p.url} target="_blank" rel="noreferrer">
            {credit}
          </a>
        ) : (
          credit
        )}
      </figcaption>
      {zoom && <PhotoFull src={photoSrc(id)} alt={p.alt} w={p.w} h={p.h} onClose={close} />}
    </figure>
  );
}

/**
 * 放大的照片：點旁邊、按 Esc 或 ✕ 關閉。開著的時候擋下其他鍵盤快捷鍵（例如模擬考的換題）。
 * 螢幕比照片小很多時（手機），點照片切換成原始尺寸，可以拖曳看細節，點的地方會留在手指底下。
 */
function PhotoFull({ src, alt, w, h, onClose }: { src: string; alt: string; w: number; h: number; onClose: () => void }) {
  const [big, setBig] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  /** 點的位置：在照片上的比例、在畫面上的座標 */
  const tap = useRef<[number, number, number, number] | null>(null);
  const canZoom = Math.min((innerWidth - 24) / w, (innerHeight - 24) / h) < 0.8;
  const done = useRef(onClose);
  done.current = onClose;
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      e.stopPropagation();
      if (e.key === 'Escape') {
        e.preventDefault();
        done.current();
      }
    };
    window.addEventListener('keydown', h, true);
    return () => window.removeEventListener('keydown', h, true);
  }, []);
  useLayoutEffect(() => {
    const el = box.current;
    if (!big || !el || !tap.current) return;
    const [rx, ry, x, y] = tap.current;
    const img = el.querySelector('img');
    if (!img) return;
    el.scrollLeft = img.offsetLeft + rx * img.offsetWidth - x;
    el.scrollTop = img.offsetTop + ry * img.offsetHeight - y;
  }, [big]);
  return createPortal(
    <div
      ref={box}
      className={cx('photo-full', big && 'big')}
      role="dialog"
      aria-modal="true"
      aria-label="放大的照片"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <img
        src={src}
        alt={alt}
        width={w}
        height={h}
        className={cx(canZoom && 'zoomable')}
        onClick={(e) => {
          e.stopPropagation();
          if (big) setBig(false);
          else if (!canZoom) onClose();
          else {
            const r = e.currentTarget.getBoundingClientRect();
            tap.current = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, e.clientX, e.clientY];
            setBig(true);
          }
        }}
      />
      {canZoom && !big && <p className="photo-full-tip">點照片看原始尺寸，點旁邊關閉</p>}
      <button type="button" className="icon-btn photo-full-close" aria-label="關閉" autoFocus>
        ✕
      </button>
    </div>,
    document.body,
  );
}
