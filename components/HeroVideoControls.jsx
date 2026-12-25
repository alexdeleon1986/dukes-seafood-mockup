'use client';
import { useEffect, useState } from 'react';
import Icon from '@/components/icons';

/**
 * Pause and play for the homepage background video. It only appears once
 * Vimeo's player has answered (see HeroVideoBackground), so it's never a dead
 * button. Talks to the iframe with Vimeo's postMessage API, no SDK.
 */
export default function HeroVideoControls({ iframeId = 'hero-vimeo' }) {
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const onReady = () => setReady(true);
    window.addEventListener('hero-video-ready', onReady);
    return () => window.removeEventListener('hero-video-ready', onReady);
  }, []);

  function toggle() {
    const player = document.getElementById(iframeId)?.contentWindow;
    if (!player) return;
    player.postMessage(JSON.stringify({ method: paused ? 'play' : 'pause' }), 'https://player.vimeo.com');
    setPaused(!paused);
  }

  if (!ready) return null;
  return (
    <button type="button" className="hv-toggle" onClick={toggle} aria-label={paused ? 'Play background video' : 'Pause background video'}>
      <Icon name={paused ? 'play' : 'pause'} />
    </button>
  );
}
