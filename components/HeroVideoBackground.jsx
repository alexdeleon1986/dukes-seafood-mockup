'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

/**
 * Homepage hero background. The photo paints first. On wider screens the Vimeo
 * loop is added once the page is idle, and it only becomes visible after Vimeo's
 * player answers. If Vimeo is blocked or down, the photo simply stays.
 *
 * Phones, small tablets and anyone who prefers reduced motion never load it.
 *
 * The iframe keeps id="hero-vimeo" so HeroVideoControls can reach it, and a
 * 'hero-video-ready' window event tells that button there's a video to pause.
 */
const VIMEO = 'https://player.vimeo.com';
const SRC = `${VIMEO}/video/1073729759?background=1&autoplay=1&loop=1&muted=1&autopause=0`;

export default function HeroVideoBackground() {
  const [inject, setInject] = useState(false);
  const [playing, setPlaying] = useState(false);
  const frame = useRef(null);

  useEffect(() => {
    const still = '(prefers-reduced-motion: reduce), (max-width: 768px)';
    if (window.matchMedia(still).matches) return undefined;
    if (typeof window.requestIdleCallback === 'function') {
      const idle = window.requestIdleCallback(() => setInject(true), { timeout: 2500 });
      return () => window.cancelIdleCallback(idle);
    }
    const timer = window.setTimeout(() => setInject(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!inject) return undefined;
    const onMessage = (e) => {
      if (e.origin !== VIMEO || e.source !== frame.current?.contentWindow) return;
      setPlaying(true);
      window.dispatchEvent(new CustomEvent('hero-video-ready'));
      window.removeEventListener('message', onMessage);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [inject]);

  return (
    <div className="hv-media">
      <Image
        className="hero-video-poster"
        src="/images/tacoma-pilings.jpg"
        alt=""
        fill
        sizes="100vw"
        preload
        fetchPriority="high"
      />
      {inject && (
        <div className={`hero-video-embed${playing ? ' is-playing' : ''}`} aria-hidden="true">
          <iframe
            id="hero-vimeo"
            ref={frame}
            src={SRC}
            allow="autoplay"
            title="Background video of Duke's"
            tabIndex={-1}
            // The player answers a ping even if its own "ready" came first.
            onLoad={() => frame.current?.contentWindow?.postMessage(JSON.stringify({ method: 'ping' }), VIMEO)}
          />
        </div>
      )}
      <div className="scrim"></div>
    </div>
  );
}
