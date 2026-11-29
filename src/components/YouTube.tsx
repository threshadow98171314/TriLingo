// YouTube 播放器（IFrame Player API），用 youtube-nocookie.com 嵌入。
import { useEffect, useRef } from 'react';

/** 用到的 YouTube IFrame Player API（只列出這裡用到的部分） */
interface YTPlayer {
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  playVideo(): void;
  pauseVideo(): void;
  getCurrentTime?(): number;
  destroy?(): void;
}
interface YTApi {
  Player: new (
    el: HTMLElement,
    options: {
      videoId: string;
      host: string;
      playerVars: Record<string, string | number>;
      events: { onReady: () => void; onStateChange: (e: { data: number }) => void };
    },
  ) => YTPlayer;
}

declare global {
  interface Window {
    YT?: YTApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let api: Promise<YTApi> | null = null;

/** 第一次用到才載入 YouTube 的播放器程式 */
function loadApi(): Promise<YTApi> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (api) return api;
  api = new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      if (window.YT) resolve(window.YT);
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.async = true;
    document.head.appendChild(s);
  });
  return api;
}

export interface YTHandle {
  /** 跳到某一秒並播放 */
  seek(t: number): void;
  play(): void;
  pause(): void;
  /** 目前播放到第幾秒 */
  time(): number;
}

export function YouTubePlayer({ videoId, onReady, onPlaying, cc }: { videoId: string; onReady?: (h: YTHandle) => void; onPlaying?: (playing: boolean) => void; cc?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const cb = useRef({ onReady, onPlaying });
  cb.current = { onReady, onPlaying };

  useEffect(() => {
    let player: YTPlayer | undefined;
    let cancelled = false;
    const box = host.current;
    loadApi().then((YT) => {
      if (cancelled || !box) return;
      const el = document.createElement('div');
      box.appendChild(el);
      player = new YT.Player(el, {
        videoId,
        host: 'https://www.youtube-nocookie.com',
        // cc：打開影片本身提供的日文字幕（官方 MV 常附歌詞字幕）
        playerVars: { playsinline: 1, rel: 0, modestbranding: 1, ...(cc ? { cc_load_policy: 1, cc_lang_pref: 'ja', hl: 'ja' } : {}) },
        events: {
          onReady: () =>
            cb.current.onReady?.({
              seek: (t) => {
                player?.seekTo(t, true);
                player?.playVideo();
              },
              play: () => player?.playVideo(),
              pause: () => player?.pauseVideo(),
              time: () => player?.getCurrentTime?.() ?? 0,
            }),
          onStateChange: (e: { data: number }) => cb.current.onPlaying?.(e.data === 1),
        },
      });
    });
    return () => {
      cancelled = true;
      player?.destroy?.();
      if (box) box.innerHTML = '';
    };
  }, [videoId, cc]);

  return (
    <div className="yt-wrap">
      <div ref={host} className="yt-host" />
    </div>
  );
}
