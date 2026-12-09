import { useEffect, useRef } from 'react';
import slide8 from '../assets/slide8.png';
import slide8Audio from '../assets/slide8Audio.mp3';

const Slide8 = () => {
  const slideRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    const slideEl = slideRef.current;
    const audioEl = audioRef.current;

    if (!slideEl || !audioEl) {
      return undefined;
    }

    let hasPlayedInView = false;
    let audioUnlocked = false;

    const isSlideVisible = () => {
      const { opacity } = window.getComputedStyle(slideEl);
      return Number.parseFloat(opacity) > 0.6;
    };

    const startAudio = () => {
      audioEl.currentTime = 0;
      return audioEl.play();
    };

    const syncAudioWithSlide = () => {
      const isVisible = isSlideVisible();

      if (isVisible && !hasPlayedInView) {
        hasPlayedInView = true;
        startAudio()
          .then(() => {
            audioUnlocked = true;
          })
          .catch(() => {});
        return;
      }

      if (!isVisible && hasPlayedInView) {
        hasPlayedInView = false;
        audioEl.pause();
        audioEl.currentTime = 0;
      }
    };

    const unlockAudio = () => {
      if (audioUnlocked) {
        return;
      }

      startAudio()
        .then(() => {
          audioUnlocked = true;

          if (!isSlideVisible()) {
            audioEl.pause();
            audioEl.currentTime = 0;
            hasPlayedInView = false;
          } else {
            hasPlayedInView = true;
          }
        })
        .catch(() => {});
    };

    syncAudioWithSlide();

    const observer = new MutationObserver(syncAudioWithSlide);
    observer.observe(slideEl, { attributes: true, attributeFilter: ['style', 'class'] });

    const unlockEvents = ['pointerdown', 'touchstart', 'wheel', 'keydown'];
    unlockEvents.forEach((eventName) => {
      window.addEventListener(eventName, unlockAudio, { passive: true });
    });

    return () => {
      observer.disconnect();
      unlockEvents.forEach((eventName) => {
        window.removeEventListener(eventName, unlockAudio);
      });
      audioEl.pause();
      audioEl.currentTime = 0;
    };
  }, []);

  return (
    <section ref={slideRef} className="slide8">
      <div className="slide1-bg zoom-none slide8-zoom-target" style={{ backgroundImage: `url(${slide8})` }}></div>
      <audio ref={audioRef} src={slide8Audio} preload="auto" />
    </section>
  );
};

export default Slide8;
