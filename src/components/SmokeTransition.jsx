import { forwardRef, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

const SmokeTransition = forwardRef((_, ref) => {
  const smokeRef = useRef(null);

  useImperativeHandle(ref, () => {
    const selector = gsap.utils.selector(smokeRef);
    const addCycle = (tl, startAt = 0) => {
      tl.set(
        smokeRef.current,
        { autoAlpha: 1, force3D: true },
        startAt
      )
        .set(
          selector('.fog-overlay'),
          { opacity: 0.38, backgroundColor: 'rgba(236, 240, 245, 0.04)' },
          startAt
        )
        .set(
          selector('.fog-top-left'),
          { xPercent: -12, yPercent: -12, scaleX: 0.96, scaleY: 0.96, opacity: 0.34 },
          startAt
        )
        .set(
          selector('.fog-top-right'),
          { xPercent: 12, yPercent: -12, scaleX: 0.96, scaleY: 0.96, opacity: 0.34 },
          startAt
        )
        .set(
          selector('.fog-bottom-left'),
          { xPercent: -18, yPercent: 18, scaleX: 0.92, scaleY: 0.92, opacity: 0.4 },
          startAt
        )
        .set(
          selector('.fog-bottom-right'),
          { xPercent: 18, yPercent: 18, scaleX: 0.92, scaleY: 0.92, opacity: 0.4 },
          startAt
        )
        .set(
          selector('.fog-center-haze'),
          { opacity: 0.14, scale: 0.96, xPercent: 0, yPercent: 0 },
          startAt
        )
        .to(
        selector('.fog-top-left'),
        {
          xPercent: -5,
          yPercent: -5,
          scaleX: 1.02,
          scaleY: 1.02,
          opacity: 0.8,
          duration: 0.24,
        },
        startAt + 0
      )
        .to(
          selector('.fog-top-right'),
          {
            xPercent: 5,
            yPercent: -5,
            scaleX: 1.02,
            scaleY: 1.02,
            opacity: 0.8,
            duration: 0.24,
          },
          startAt + 0.02
        )
        .to(
          selector('.fog-bottom-left'),
          {
            xPercent: -8,
            yPercent: 8,
            scaleX: 1.04,
            scaleY: 1.04,
            opacity: 0.82,
            duration: 0.26,
          },
          startAt + 0.04
        )
        .to(
          selector('.fog-bottom-right'),
          {
            xPercent: 8,
            yPercent: 8,
            scaleX: 1.04,
            scaleY: 1.04,
            opacity: 0.82,
            duration: 0.26,
          },
          startAt + 0.06
        )
        .to(
          selector('.fog-center-haze'),
          {
            opacity: 0.48,
            scale: 1.03,
            duration: 0.24,
          },
          startAt + 0.1
        )
        .to(
          selector('.fog-overlay'),
          {
            opacity: 1,
            duration: 0.18,
          },
          startAt + 0.16
        )
        .to(
          selector('.fog-top-left'),
          {
            xPercent: 14,
            yPercent: 12,
            scaleX: 1.65,
            scaleY: 1.52,
            opacity: 0.9,
            duration: 0.42,
          },
          startAt + 0.22
        )
        .to(
          selector('.fog-top-right'),
          {
            xPercent: -14,
            yPercent: 12,
            scaleX: 1.65,
            scaleY: 1.52,
            opacity: 0.9,
            duration: 0.42,
          },
          startAt + 0.24
        )
        .to(
          selector('.fog-bottom-left'),
          {
            xPercent: 16,
            yPercent: -18,
            scaleX: 1.82,
            scaleY: 1.68,
            opacity: 0.92,
            duration: 0.44,
          },
          startAt + 0.25
        )
        .to(
          selector('.fog-bottom-right'),
          {
            xPercent: -16,
            yPercent: -18,
            scaleX: 1.82,
            scaleY: 1.68,
            opacity: 0.92,
            duration: 0.44,
          },
          startAt + 0.27
        )
        .to(
          selector('.fog-center-haze'),
          {
            opacity: 0.86,
            scale: 1.18,
            xPercent: 0,
            yPercent: 0,
            duration: 0.4,
          },
          startAt + 0.3
        )
        .to(
          selector('.fog-overlay'),
          {
            backgroundColor: 'rgba(236, 240, 245, 0.22)',
            duration: 0.26,
          },
          startAt + 0.42
        )
        .to(
          selector('.fog-bank'),
          {
            scaleX: 2.12,
            scaleY: 1.94,
            opacity: 0.98,
            duration: 0.24,
          },
          startAt + 0.52
        )
        .to(
          selector('.fog-center-haze'),
          {
            opacity: 0.98,
            scale: 1.3,
            duration: 0.24,
          },
          startAt + 0.54
        )
        .to(
          selector('.fog-bank'),
          {
            opacity: 0,
            scaleX: 2.22,
            scaleY: 2.04,
            duration: 0.28,
          },
          startAt + 0.76
        )
        .to(
          selector('.fog-center-haze'),
          {
            opacity: 0,
            scale: 1.38,
            duration: 0.28,
          },
          startAt + 0.78
        )
        .to(
          selector('.fog-overlay'),
          {
            opacity: 0,
            backgroundColor: 'rgba(236, 240, 245, 0)',
            duration: 0.2,
          },
          startAt + 0.82
        );
    };

    return {
      setInitialState() {
        gsap.set(smokeRef.current, { autoAlpha: 1, force3D: true });
        gsap.set(selector('.fog-overlay'), { opacity: 0.38, backgroundColor: 'rgba(236, 240, 245, 0.04)' });
        gsap.set(selector('.fog-bank'), { force3D: true });
        gsap.set(selector('.fog-center-haze'), { force3D: true });
        gsap.set(selector('.fog-top-left'), { xPercent: -12, yPercent: -12, scaleX: 0.96, scaleY: 0.96, opacity: 0.34 });
        gsap.set(selector('.fog-top-right'), { xPercent: 12, yPercent: -12, scaleX: 0.96, scaleY: 0.96, opacity: 0.34 });
        gsap.set(selector('.fog-bottom-left'), { xPercent: -18, yPercent: 18, scaleX: 0.92, scaleY: 0.92, opacity: 0.4 });
        gsap.set(selector('.fog-bottom-right'), { xPercent: 18, yPercent: 18, scaleX: 0.92, scaleY: 0.92, opacity: 0.4 });
        gsap.set(selector('.fog-center-haze'), { opacity: 0.14, scale: 0.96, xPercent: 0, yPercent: 0 });
      },
      addToTimeline(tl, startAt = 0) {
        addCycle(tl, startAt);
      },
    };
  }, []);

  return (
    <div ref={smokeRef} className="smoke-transition" aria-hidden="true">
      <div className="fog-overlay">
        <div className="fog-bank fog-top-left"></div>
        <div className="fog-bank fog-top-right"></div>
        <div className="fog-bank fog-bottom-left"></div>
        <div className="fog-bank fog-bottom-right"></div>
        <div className="fog-center-haze"></div>
      </div>
    </div>
  );
});

SmokeTransition.displayName = 'SmokeTransition';

export default SmokeTransition;
