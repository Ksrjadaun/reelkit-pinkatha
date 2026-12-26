// Loads the episode's build/index.html (same file the Python renderer uses), injects its <style> + <script>s once,
// then draws REEL.draw(ctx, frame / fps) for every Remotion frame. Audio = episodes/<ep>/audio/mix.wav.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

export type Props = { ep: string };
let loading: Promise<any> | null = null;

function loadEngine(ep: string): Promise<any> {
  if (loading) return loading;
  loading = (async () => {
    const base = staticFile(`episodes/${ep}/build/`);
    const html = await (await fetch(base + 'index.html')).text();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    for (const st of Array.from(doc.querySelectorAll('style'))) {
      const el = document.createElement('style');
      el.textContent = st.textContent!.replace(/url\(([^)]+)\)/g, (_, u) => `url(${new URL(u, location.origin + base).href})`);
      document.head.appendChild(el);
    }
    for (const sc of Array.from(doc.querySelectorAll('script[src]'))) {
      await new Promise<void>((ok, bad) => {
        const el = document.createElement('script');
        el.src = new URL(sc.getAttribute('src')!, location.origin + base).href;
        el.onload = () => ok(); el.onerror = () => bad(new Error('failed ' + el.src));
        document.body.appendChild(el);
      });
    }
    await document.fonts.ready;
    for (const f of Array.from(document.fonts)) await f.load();
    const reel = new Function('return REEL')();   // engine globals are top-level consts, not window props
    await reel.init();
    return reel;
  })();
  return loading;
}

export const Reel = ({ ep }: Props) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const [reel, setReel] = useState<any>(null);
  const [handle] = useState(() => delayRender('loading reel engine'));
  useEffect(() => { loadEngine(ep).then(r => { setReel(r); continueRender(handle); }); }, [ep, handle]);
  useLayoutEffect(() => {
    if (!reel || !ref.current) return;
    const x = ref.current.getContext('2d')!;
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, 1080, 1920);
    reel.draw(x, frame / fps);
  }, [reel, frame, fps]);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <canvas ref={ref} width={1080} height={1920} style={{ width: '100%', height: '100%' }} />
      <Audio src={staticFile(`episodes/${ep}/audio/mix.wav`)} />
    </AbsoluteFill>
  );
};
