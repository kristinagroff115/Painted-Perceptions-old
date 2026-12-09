import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Slide1 from '../components/Slide1';
import Slide2 from '../components/Slide2';
import Slide3 from '../components/Slide3';
import Slide4 from '../components/Slide4';
import Slide5 from '../components/Slide5';
import Slide6 from '../components/Slide6';
import Slide7 from '../components/Slide7';
import Slide8 from '../components/Slide8';
import Slide9 from '../components/Slide9';
import Slide10 from '../components/footer';
import SmokeTransition from '../components/SmokeTransition';
import TopTagline from '../components/TopTagline';

gsap.registerPlugin(ScrollTrigger);

const HomePage = () => {
  const sceneRef = useRef(null);
  const smokeRef = useRef(null);
  const shouldRenderSmoke =
    typeof window !== 'undefined' &&
    !window.matchMedia('(max-width: 1024px), (pointer: coarse), (prefers-reduced-motion: reduce)').matches;

  useLayoutEffect(() => {
    const smokeEnabled =
      !window.matchMedia('(max-width: 1024px), (pointer: coarse), (prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      gsap.set('.slide2', { opacity: 0 });
      gsap.set('.slide3', { opacity: 0 });
      gsap.set('.slide4', { opacity: 0 });
      gsap.set('.slide5', { opacity: 0 });
      gsap.set('.slide6', { opacity: 0 });
      gsap.set('.slide7', { opacity: 0 });
      gsap.set('.slide8', { opacity: 0 });
      gsap.set('.slide9', { opacity: 0 });
      gsap.set('.slide10', { opacity: 0, zIndex: 0, pointerEvents: 'none' });
      gsap.set('.slide8-zoom-target', { scale: 1, transformOrigin: '50% 50%', force3D: true });
      gsap.set('.slide3 .slide3-content', { opacity: 1 });
      gsap.set('.slide3 .slide3-frame', { opacity: 0, y: 18 });
      gsap.set('.slide3 .slide3-heading-line', { opacity: 0, y: 42 });
      gsap.set('.slide3 .slide3-line', { opacity: 0, y: 28 });
      gsap.set('.slide3 .slide3-line span', { y: 0 });
      gsap.set('.slide5 .slide5-content', { opacity: 1 });
      gsap.set('.slide5 .slide5-frame', { opacity: 0, y: 18 });
      gsap.set('.slide5 .slide5-heading-line', { opacity: 0, y: 42 });
      gsap.set('.slide5 .slide5-line', { opacity: 0, y: 28 });
      gsap.set('.slide5 .slide5-line span', { y: 0 });
      gsap.set('.slide7 .slide7-content', { opacity: 1 });
      gsap.set('.slide7 .slide7-heading-line', { opacity: 0, y: 42 });
      gsap.set('.slide7 .slide7-line', { opacity: 0, y: 28 });
      gsap.set('.slide7 .slide7-line span', { y: 0 });
      gsap.set('.slide9 .slide9-photo-frame', { opacity: 0, y: 32 });
      gsap.set('.slide9 .slide9-kicker', { opacity: 0, y: 20 });
      gsap.set('.slide9 .slide9-title', { opacity: 0, y: 26 });
      gsap.set('.slide9 .slide9-body', { opacity: 0, y: 24 });
      gsap.set('.slide10 .slide10-nav a', { opacity: 0, y: 18 });
      gsap.set('.slide10 .slide10-footer', { opacity: 0, y: 18 });
      if (smokeEnabled) {
        smokeRef.current?.setInitialState();
      }

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: sceneRef.current,
          start: 'top top',
          end: '+=1920%',
          scrub: 1.2,
          pin: '.slides-pin',
          anticipatePin: 1,
        },
      });

      if (smokeEnabled) {
        smokeRef.current?.addToTimeline(tl, 0);
      }

      tl.to(
          '.slide1',
          {
            scale: 1.025,
            duration: 0.42,
          },
          0.28
        )
        .to(
          '.slide2',
          {
            opacity: 1,
            duration: 0.24,
          },
          0.62
        )
        .to(
          '.slide1',
          {
            opacity: 0,
            duration: 0.16,
          },
          0.8
        );

      if (smokeEnabled) {
        smokeRef.current?.addToTimeline(tl, 1);
      }

      tl.to(
          '.slide2',
          {
            scale: 1.025,
            duration: 0.42,
          },
          1.28
        )
        .to(
          '.slide3',
          {
            opacity: 1,
            duration: 0.24,
          },
          1.62
        )
        .to(
          '.slide3-content',
          {
            opacity: 1,
            duration: 0.24,
          },
          1.7
        )
        .to(
          '.slide2',
          {
            opacity: 0,
            duration: 0.16,
          },
          1.8
        );

      tl.to(
          '.slide3 .slide3-frame',
          {
            opacity: 1,
            y: 0,
            duration: 0.22,
          },
          2.02
        )
        .to(
          '.slide3 .slide3-heading-line:nth-of-type(1)',
          {
            opacity: 1,
            y: 0,
            duration: 0.22,
          },
          2.12
        )
        .to(
          '.slide3 .slide3-heading-line:nth-of-type(2)',
          {
            opacity: 1,
            y: 0,
            duration: 0.22,
          },
          2.28
        )
        .to(
          '.slide3 .slide3-line:nth-of-type(1)',
          {
            opacity: 1,
            y: 0,
            duration: 0.18,
          },
          2.5
        )
        .to(
          '.slide3 .slide3-line:nth-of-type(2)',
          {
            opacity: 1,
            y: 0,
            duration: 0.18,
          },
          2.66
        )
        .to(
          '.slide3 .slide3-line:nth-of-type(3)',
          {
            opacity: 1,
            y: 0,
            duration: 0.18,
          },
          2.82
        )
        .to(
          '.slide3 .slide3-line:nth-of-type(4)',
          {
            opacity: 1,
            y: 0,
            duration: 0.2,
          },
          2.98
        );

      if (smokeEnabled) {
        smokeRef.current?.addToTimeline(tl, 3.28);
      }

      tl.to(
          '.slide3',
          {
            scale: 1.02,
            duration: 0.34,
          },
          3.46
        )
        .to(
          '.slide4',
          {
            opacity: 1,
            duration: 0.24,
          },
          3.9
        )
        .to(
          '.slide3',
          {
            opacity: 0,
            duration: 0.16,
          },
          4.08
        );

      if (smokeEnabled) {
        smokeRef.current?.addToTimeline(tl, 4.28);
      }

      tl.to(
          '.slide4',
          {
            scale: 1.025,
            duration: 0.42,
          },
          4.56
        )
        .to(
          '.slide5',
          {
            opacity: 1,
            duration: 0.24,
          },
          4.9
        )
        .to(
          '.slide5-content',
          {
            opacity: 1,
            duration: 0.24,
          },
          4.98
        )
        .to(
          '.slide4',
          {
            opacity: 0,
            duration: 0.16,
          },
          5.08
        );

      tl.to(
          '.slide5 .slide5-frame',
          {
            opacity: 1,
            y: 0,
            duration: 0.22,
          },
          5.3
        )
        .to(
          '.slide5 .slide5-heading-line:nth-of-type(1)',
          {
            opacity: 1,
            y: 0,
            duration: 0.22,
          },
          5.4
        )
        .to(
          '.slide5 .slide5-heading-line:nth-of-type(2)',
          {
            opacity: 1,
            y: 0,
            duration: 0.22,
          },
          5.56
        )
        .to(
          '.slide5 .slide5-line:nth-of-type(1)',
          {
            opacity: 1,
            y: 0,
            duration: 0.18,
          },
          5.78
        )
        .to(
          '.slide5 .slide5-line:nth-of-type(2)',
          {
            opacity: 1,
            y: 0,
            duration: 0.18,
          },
          5.94
        )
        .to(
          '.slide5 .slide5-line:nth-of-type(3)',
          {
            opacity: 1,
            y: 0,
            duration: 0.18,
          },
          6.1
        )
        .to(
          '.slide5 .slide5-line:nth-of-type(4)',
          {
            opacity: 1,
            y: 0,
            duration: 0.2,
          },
          6.26
        );

      if (smokeEnabled) {
        smokeRef.current?.addToTimeline(tl, 6.56);
      }

      tl.to(
          '.slide5',
          {
            scale: 1.02,
            duration: 0.34,
          },
          6.74
        )
        .to(
          '.slide6',
          {
            opacity: 1,
            duration: 0.24,
          },
          7.18
        )
        .to(
          '.slide5',
          {
            opacity: 0,
            duration: 0.16,
          },
          7.36
        );

      if (smokeEnabled) {
        smokeRef.current?.addToTimeline(tl, 7.66);
      }

      tl.to(
          '.slide6',
          {
            scale: 1.025,
            duration: 0.42,
          },
          7.94
        )
        .to(
          '.slide7',
          {
            opacity: 1,
            duration: 0.24,
          },
          8.28
        )
        .to(
          '.slide6',
          {
            opacity: 0,
            duration: 0.16,
          },
          8.46
        )
        .to(
          '.slide7 .slide7-heading-line:nth-of-type(1)',
          {
            opacity: 1,
            y: 0,
            duration: 0.22,
          },
          8.66
        )
        .to(
          '.slide7 .slide7-heading-line:nth-of-type(2)',
          {
            opacity: 1,
            y: 0,
            duration: 0.22,
          },
          8.82
        )
        .to(
          '.slide7 .slide7-line:nth-of-type(1)',
          {
            opacity: 1,
            y: 0,
            duration: 0.18,
          },
          9.04
        )
        .to(
          '.slide7 .slide7-line:nth-of-type(2)',
          {
            opacity: 1,
            y: 0,
            duration: 0.18,
          },
          9.2
        )
        .to(
          '.slide7 .slide7-line:nth-of-type(3)',
          {
            opacity: 1,
            y: 0,
            duration: 0.2,
          },
          9.36
        );

      if (smokeEnabled) {
        smokeRef.current?.addToTimeline(tl, 9.66);
      }

      tl.to(
          '.slide7',
          {
            scale: 1.02,
            duration: 0.34,
          },
          9.84
        )
        .to(
          '.slide8',
          {
            opacity: 1,
            duration: 0.24,
          },
          10.28
        )
        .to(
          '.slide7',
          {
            opacity: 0,
            duration: 0.16,
          },
          10.46
        );

      tl.to(
          '.slide8-zoom-target',
          {
            scale: 5.5,
            duration: 2.2,
          },
          10.86
        );

      if (smokeEnabled) {
        smokeRef.current?.addToTimeline(tl, 12.18);
      }

      tl.to(
          '.slide8',
          {
            opacity: 0,
            duration: 0.22,
          },
          12.82
        )
        .to(
          '.slide9',
          {
            opacity: 1,
            duration: 0.36,
          },
          12.92
        )
        .to(
          '.slide9 .slide9-photo-frame',
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
          },
          13.3
        )
        .to(
          '.slide9 .slide9-kicker',
          {
            opacity: 1,
            y: 0,
            duration: 0.18,
          },
          13.52
        )
        .to(
          '.slide9 .slide9-title',
          {
            opacity: 1,
            y: 0,
            duration: 0.24,
          },
          13.64
        )
        .to(
          '.slide9 .slide9-body:nth-of-type(1)',
          {
            opacity: 1,
            y: 0,
            duration: 0.2,
          },
          13.9
        )
        .to(
          '.slide9 .slide9-body:nth-of-type(2)',
          {
            opacity: 1,
            y: 0,
            duration: 0.2,
          },
          14.12
        );

      if (smokeEnabled) {
        smokeRef.current?.addToTimeline(tl, 14.46);
      }

      tl.to(
          '.slide9',
          {
            scale: 1.02,
            duration: 0.32,
          },
          14.62
        )
        .set(
          '.slide10',
          {
            zIndex: 0,
            pointerEvents: 'none',
          },
          15
        )
        .set(
          '.slide10',
          {
            zIndex: 20,
            pointerEvents: 'auto',
          },
          15.04
        )
        .to(
          '.slide10',
          {
            opacity: 1,
            duration: 0.28,
          },
          15.06
        )
        .to(
          '.slide9',
          {
            opacity: 0,
            duration: 0.16,
          },
          15.22
        )
        .to(
          '.slide10 .slide10-nav a',
          {
            opacity: 1,
            y: 0,
            duration: 0.18,
            stagger: 0.08,
          },
          15.38
        )
        .to(
          '.slide10 .slide10-footer',
          {
            opacity: 1,
            y: 0,
            duration: 0.24,
          },
          15.84
        );
    }, sceneRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sceneRef} className="homepage">
      <TopTagline />
      <div className="slides-pin">
        <Slide1 />
        <Slide2 />
        <Slide3 />
        <Slide4 />
        <Slide5 />
        <Slide6 />
        <Slide7 />
        <Slide8 />
        <Slide9 />
        <Slide10 />
        {shouldRenderSmoke && <SmokeTransition ref={smokeRef} />}
      </div>
    </div>
  );
};

export default HomePage;
