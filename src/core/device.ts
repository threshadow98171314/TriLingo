// 這台裝置是不是 iPhone、iPad，以及是不是從主畫面的圖示打開的（加到主畫面的網頁 App）。
// 「今天」頁的「加到主畫面」說明卡、設定頁的語音提示會用到。

/** iPhone、iPad（iPad 的 Safari 預設假裝成 Mac 電腦，用觸控點數分辨） */
export function isIOS(
  ua = typeof navigator === 'undefined' ? '' : navigator.userAgent,
  touchPoints = typeof navigator === 'undefined' ? 0 : navigator.maxTouchPoints,
): boolean {
  return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && touchPoints > 1);
}

/** 從主畫面的圖示打開（不是在瀏覽器的分頁裡） */
export function isStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return (navigator as Navigator & { standalone?: boolean }).standalone === true || window.matchMedia?.('(display-mode: standalone)').matches === true;
}
