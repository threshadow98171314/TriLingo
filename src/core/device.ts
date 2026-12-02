// 這台裝置是不是 iPhone、iPad，以及是不是從主畫面的圖示打開的（加到主畫面的網頁 App）。
// 「今天」頁的「加到主畫面」說明卡、設定頁的語音提示會用到。

/** iPhone、iPad（iPad 的 Safari 預設假裝成 Mac 電腦，用觸控點數分辨） */
export function isIOS(
  ua = typeof navigator === 'undefined' ? '' : navigator.userAgent,
  touchPoints = typeof navigator === 'undefined' ? 0 : navigator.maxTouchPoints,
): boolean {
  return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && touchPoints > 1);
}

/**
 * iPhone、iPad 上用哪個瀏覽器打開：Chrome、Safari，或其他（Firefox、Edge，以及 LINE、Facebook 等 App 裡的瀏覽器）。
 * 都是 Safari 的引擎，只是「分享」按鈕的位置不同；App 裡的瀏覽器不能加到主畫面。
 */
export function iosBrowser(ua = typeof navigator === 'undefined' ? '' : navigator.userAgent): 'chrome' | 'safari' | 'inapp' | 'other' {
  if (/CriOS\//.test(ua)) return 'chrome';
  if (/\bLine\/|FBAN|FBAV|Instagram|MicroMessenger/.test(ua)) return 'inapp';
  if (/FxiOS\/|EdgiOS\/|OPiOS\/|GSA\//.test(ua)) return 'other';
  return 'safari';
}

/** 從主畫面的圖示打開（不是在瀏覽器的分頁裡） */
export function isStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return (navigator as Navigator & { standalone?: boolean }).standalone === true || window.matchMedia?.('(display-mode: standalone)').matches === true;
}
