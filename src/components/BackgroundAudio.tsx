import { useEffect, useRef } from 'react';

const AUDIO_SRC = '/assets/aistudio/atlasaudio-sweet-512262_30fbb0ee.mp3';
const STORAGE_KEY = 'reflection_bg_audio_muted';
const DEFAULT_VOLUME = 0.28;

export function BackgroundAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }

    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = DEFAULT_VOLUME;
    audio.loop = true;

    let interactionBound = false;

    const removeInteractionListeners = () => {
      if (!interactionBound) return;
      interactionBound = false;
      window.removeEventListener('pointerdown', handleInteraction, true);
      window.removeEventListener('click', handleInteraction, true);
      window.removeEventListener('touchstart', handleInteraction, true);
      window.removeEventListener('keydown', handleInteraction, true);
    };

    const tryPlay = () => {
      if (!audio.paused) {
        removeInteractionListeners();
        return;
      }
      audio.volume = DEFAULT_VOLUME;
      audio
        .play()
        .then(() => {
          removeInteractionListeners();
        })
        .catch(() => {
          addInteractionListeners();
        });
    };

    const handleInteraction = () => {
      tryPlay();
    };

    const addInteractionListeners = () => {
      if (interactionBound) return;
      interactionBound = true;
      window.addEventListener('pointerdown', handleInteraction, true);
      window.addEventListener('click', handleInteraction, true);
      window.addEventListener('touchstart', handleInteraction, true);
      window.addEventListener('keydown', handleInteraction, true);
    };

    const handleVisibilityChange = () => {
      if (!document.hidden && audio.paused) {
        tryPlay();
      }
    };

    tryPlay();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      removeInteractionListeners();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return <audio ref={audioRef} src={AUDIO_SRC} autoPlay loop preload="auto" playsInline />;
}
