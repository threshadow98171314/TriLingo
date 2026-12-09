// 多益 Part 1 的真實照片（CC0）。寬高照原始比例，載入前就先佔好位置，版面不會跳動。
import { PHOTOS, photoSrc } from '../content/photos';
import { cx } from '../core/util';

export function Photo({ id, small, link }: { id: string; small?: boolean; /** 註明出處時附上原始照片的連結（作答中不放，免得誤點離開） */ link?: boolean }) {
  const p = PHOTOS[id];
  if (!p) return null;
  const credit = `${p.by}／${p.site}（CC0）`;
  return (
    <figure className={cx('photo', small && 'small', p.h > p.w && 'tall')}>
      <img src={photoSrc(id)} width={p.w} height={p.h} alt={p.alt} decoding="async" />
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
    </figure>
  );
}
